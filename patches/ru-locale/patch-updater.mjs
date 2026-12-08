#!/usr/bin/env node
// Направляет автообновление RU-сборки в наш репозиторий, а не в апстрим.
//
//   node patch-updater.mjs [repo_root]
//
// Зачем: апстрим зашивает в packages/electron/updater-feed.mjs владельца
// 'openchamber' и зеркала downloads.openchamber.dev. Если оставить как есть,
// установленная RU-сборка будет предлагать и скачивать английский релиз
// апстрима. Здесь:
//   • PRODUCTION/CANARY/MIRROR-фиды переводятся на Gegaremant/OpenChamber_ru;
//   • build.publish в packages/electron/package.json — туда же, чтобы
//     сгенерированный app-update.yml не остался апстримным;
//   • artifactName получает префикс OpenChamber_ru — тогда electron-builder
//     сам кладёт latest*.yml с именами наших файлов, и переименовывать
//     артефакты после сборки не нужно (переименование ломало манифесты).
//
// Скрипт идемпотентен: повторный прогон не меняет уже пропатченные файлы.
import fs from 'node:fs';
import path from 'node:path';

const OWNER = 'Gegaremant';
const REPO = 'OpenChamber_ru';
const LATEST_ASSETS = `https://github.com/${OWNER}/${REPO}/releases/latest/download/`;

const root = path.resolve(process.argv[2] || process.cwd());
let updated = 0;

function writeIfChanged(file, before, after) {
  if (after === before) return false;
  fs.writeFileSync(file, after);
  updated += 1;
  return true;
}

// ------------------------------------------------------------
// 1. updater-feed.mjs — адрес, куда приложение ходит за обновлениями.
// ------------------------------------------------------------
const feedFile = path.join(root, 'packages/electron/updater-feed.mjs');
if (!fs.existsSync(feedFile)) {
  console.warn('::warning::patch-updater: нет packages/electron/updater-feed.mjs — фид обновлений не пропатчен');
} else {
  const before = fs.readFileSync(feedFile, 'utf8');
  let after = before;

  // GitHub-провайдер: owner/repo внутри PRODUCTION_UPDATER_FEED.
  after = after.replace(/owner:\s*'openchamber'/g, `owner: '${OWNER}'`);
  after = after.replace(/repo:\s*'openchamber'/g, `repo: '${REPO}'`);

  // Generic-фиды (canary и зеркала) указывали на серверы апстрима. Ведём их
  // на latest-ассеты нашего репозитория: /releases/latest/download/<asset>
  // отдаёт файл из последнего опубликованного релиза, включая latest*.yml.
  after = after.replace(
    /https:\/\/github\.com\/openchamber\/openchamber\/releases\/download\/canary\//g,
    LATEST_ASSETS,
  );
  after = after.replace(
    /https:\/\/downloads\.openchamber\.dev\/desktop\/(?:stable|canary)\//g,
    LATEST_ASSETS,
  );

  if (writeIfChanged(feedFile, before, after)) {
    console.log('  ✓ updater-feed.mjs: обновления ищутся в ' + OWNER + '/' + REPO);
  } else {
    console.log('  → updater-feed.mjs уже указывает на ' + OWNER + '/' + REPO);
  }
}

// ------------------------------------------------------------
// 2. packages/electron/package.json — publish + имена артефактов.
// ------------------------------------------------------------
const pkgFile = path.join(root, 'packages/electron/package.json');
if (!fs.existsSync(pkgFile)) {
  console.warn('::warning::patch-updater: нет packages/electron/package.json — publish не пропатчен');
} else {
  const raw = fs.readFileSync(pkgFile, 'utf8');
  let pkg;
  try {
    pkg = JSON.parse(raw);
  } catch (error) {
    console.warn('::warning::patch-updater: package.json не разобран (' + error.message + ') — пропуск');
    pkg = null;
  }

  if (pkg) {
    pkg.build = pkg.build && typeof pkg.build === 'object' ? pkg.build : {};

    // publish может быть объектом или массивом провайдеров.
    const withOurs = (entry) => ({
      ...(entry && typeof entry === 'object' ? entry : {}),
      provider: 'github',
      owner: OWNER,
      repo: REPO,
    });
    if (Array.isArray(pkg.build.publish)) {
      pkg.build.publish = pkg.build.publish.map(withOurs);
      if (pkg.build.publish.length === 0) pkg.build.publish.push(withOurs({}));
    } else {
      pkg.build.publish = withOurs(pkg.build.publish);
    }

    // Имя файла: electron-builder строит по нему latest*.yml. Держим префикс
    // OpenChamber_ru, чтобы манифест и реальный ассет совпадали без правок.
    const brand = (value) => {
      if (typeof value !== 'string' || value.length === 0) return value;
      const templated = value.replace(/\$\{productName\}/g, REPO);
      return templated.replace(/^OpenChamber(?!_ru)/, REPO);
    };

    pkg.build.artifactName = brand(pkg.build.artifactName)
      || `${REPO}-\${version}-\${os}-\${arch}.\${ext}`;
    for (const platform of ['win', 'mac', 'linux']) {
      if (pkg.build[platform] && typeof pkg.build[platform] === 'object') {
        const current = pkg.build[platform].artifactName;
        pkg.build[platform].artifactName = brand(current)
          || `${REPO}-\${version}-${platform === 'win' ? 'win' : platform === 'mac' ? 'mac' : 'linux'}-\${arch}.\${ext}`;
      }
    }

    const serialized = JSON.stringify(pkg, null, 2) + (raw.endsWith('\n') ? '\n' : '');
    if (writeIfChanged(pkgFile, raw, serialized)) {
      console.log('  ✓ package.json: publish и artifactName → ' + OWNER + '/' + REPO);
    } else {
      console.log('  → package.json уже настроен на ' + OWNER + '/' + REPO);
    }
  }
}

// ------------------------------------------------------------
// 3. updater-feed.test.mjs — ожидания теста под наш репозиторий.
// ------------------------------------------------------------
// Тесты не входят в собранное приложение и CI их не запускает, но оставлять
// в дереве проверки, которые заведомо падают после патча, — значит прятать
// реальные регрессии. Приводим ожидания к тем же адресам, что и код.
const feedTestFile = path.join(root, 'packages/electron/updater-feed.test.mjs');
if (fs.existsSync(feedTestFile)) {
  const before = fs.readFileSync(feedTestFile, 'utf8');
  let after = before
    .replace(/owner:\s*'openchamber'/g, `owner: '${OWNER}'`)
    .replace(/repo:\s*'openchamber'/g, `repo: '${REPO}'`)
    .replace(/https:\/\/github\.com\/openchamber\/openchamber\/releases\/download\/canary\//g, LATEST_ASSETS)
    .replace(/https:\/\/downloads\.openchamber\.dev\/desktop\/(?:stable|canary)\//g, LATEST_ASSETS);
  if (writeIfChanged(feedTestFile, before, after)) {
    console.log('  ✓ updater-feed.test.mjs: ожидания обновлены под ' + OWNER + '/' + REPO);
  }
}

console.log(`patch-updater: обновлено файлов — ${updated}.`);
process.exit(0);
