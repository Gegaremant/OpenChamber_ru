#!/usr/bin/env node
// Единый источник версии для мобильных сборок.
//
// Android-манифест раньше подставлял versionName = "1.0", если в окружении
// не было OPENCHAMBER_ANDROID_VERSION_NAME. Именно это и показывал APK:
// версия в интерфейсе не совпадала с версией релиза. Теперь запасное
// значение берётся из корневого package.json (он же равен тегу релиза),
// а CI по-прежнему может переопределить его через OPENCHAMBER_ANDROID_*.
//
// Скрипт идемпотентен: повторный прогон не добавляет второй def/скрипт.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || process.cwd());
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
const write = (relative, content) => fs.writeFileSync(path.join(root, relative), content);

const packageJsonPath = path.join(root, 'package.json');
if (!fs.existsSync(packageJsonPath)) {
  console.error(`  ✗ patch-mobile-version: нет ${packageJsonPath}`);
  process.exit(1);
}

const appVersion = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8')).version;
if (typeof appVersion !== 'string' || !/^\d+\.\d+\.\d+([-.][\w.]+)?$/.test(appVersion)) {
  console.error(`  ✗ patch-mobile-version: некорректная версия в package.json: ${String(appVersion)}`);
  process.exit(1);
}

let failed = false;

// ---------------------------------------------------------------------------
// Android: versionName из package.json вместо жёсткого "1.0"
// ---------------------------------------------------------------------------
const gradlePath = 'packages/mobile/android/app/build.gradle';
if (!fs.existsSync(path.join(root, gradlePath))) {
  console.error(`  ✗ patch-mobile-version: нет ${gradlePath}`);
  process.exit(1);
}

let gradle = read(gradlePath);

if (!gradle.includes('def packageVersion =')) {
  const anchor = /def ciVersionName = System\.getenv\('OPENCHAMBER_ANDROID_VERSION_NAME'\)\n/;
  if (!anchor.test(gradle)) {
    console.error('  ✗ patch-mobile-version: не найден def ciVersionName в build.gradle');
    failed = true;
  } else {
    gradle = gradle.replace(
      anchor,
      "$&def packageVersion = new groovy.json.JsonSlurper().parse(new File(rootProject.projectDir, '../../../package.json')).version\n",
    );
  }
}

if (/versionName ciVersionName \?: "1\.0"/.test(gradle)) {
  gradle = gradle.replace(/versionName ciVersionName \?: "1\.0"/, 'versionName ciVersionName ?: packageVersion');
}

// Release-подпись уже есть в апстриме v2.9.0, но если её уберут — лучше
// остановиться с понятной ошибкой, чем выпустить неподписанный APK.
if (!/signingConfigs\s*\{[\s\S]*?release\s*\{/.test(gradle)) {
  console.error('  ✗ patch-mobile-version: в build.gradle нет signingConfigs.release');
  failed = true;
}
if (!/signingConfig signingConfigs\.release/.test(gradle)) {
  console.error('  ✗ patch-mobile-version: release-сборка не использует signingConfigs.release');
  failed = true;
}

if (!/versionName ciVersionName \?: packageVersion/.test(gradle)) {
  console.error('  ✗ patch-mobile-version: versionName всё ещё не берёт версию из package.json');
  failed = true;
}

write(gradlePath, gradle);

// ---------------------------------------------------------------------------
// iOS: MARKETING_VERSION из того же package.json (сборка iOS в CI не идёт,
// но локальная сборка не должна показывать 1.0)
// ---------------------------------------------------------------------------
const pbxprojPath = 'packages/mobile/ios/App/App.xcodeproj/project.pbxproj';
if (fs.existsSync(path.join(root, pbxprojPath))) {
  let pbxproj = read(pbxprojPath);
  const before = pbxproj;
  pbxproj = pbxproj.replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${appVersion};`);
  if (pbxproj !== before) {
    write(pbxprojPath, pbxproj);
    console.log(`  ✓ iOS MARKETING_VERSION = ${appVersion}`);
  }
  if (!new RegExp(`MARKETING_VERSION = ${appVersion.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')};`).test(pbxproj)) {
    console.error('  ✗ patch-mobile-version: iOS MARKETING_VERSION не обновлён');
    failed = true;
  }
} else {
  console.log('  → iOS project.pbxproj не найден, пропуск');
}

// ---------------------------------------------------------------------------
// Скрипт release-сборки: ci-autofix получает одну короткую команду без
// вложенных кавычек, поэтому проще добавить npm-скрипт, чем собирать
// gradle-команду строкой в workflow.
// ---------------------------------------------------------------------------
const mobilePkgPath = 'packages/mobile/package.json';
if (!fs.existsSync(path.join(root, mobilePkgPath))) {
  console.error(`  ✗ patch-mobile-version: нет ${mobilePkgPath}`);
  process.exit(1);
}
const mobilePkg = JSON.parse(read(mobilePkgPath));
mobilePkg.scripts = mobilePkg.scripts || {};
if (!mobilePkg.scripts['build:android:release']) {
  mobilePkg.scripts['build:android:release'] =
    'node scripts/with-mobile-env.mjs "bun run sync && ./android/gradlew -p android assembleRelease"';
  write(mobilePkgPath, JSON.stringify(mobilePkg, null, 2) + '\n');
  console.log('  ✓ packages/mobile: добавлен build:android:release');
}
if (!mobilePkg.scripts['build:android:release']) {
  console.error('  ✗ patch-mobile-version: build:android:release не добавлен');
  failed = true;
}

if (failed) {
  process.exit(1);
}
console.log(`  ✓ мобильная версия берётся из package.json: ${appVersion}`);
