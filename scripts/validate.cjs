'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const manifestPath = path.join(root, 'package.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const expectedThemes = [
  { label: 'Porcelain', path: './themes/porcelain-color-theme.json', uiTheme: 'vs' },
  { label: 'Porcelain Dark', path: './themes/porcelain-dark-color-theme.json', uiTheme: 'vs-dark' },
];

function fail(message) {
  console.error(`✗ ${message}`);
  process.exitCode = 1;
}

if (manifest.contributes?.themes?.length !== expectedThemes.length) {
  fail(`Expected exactly ${expectedThemes.length} contributed themes.`);
}

for (const expected of expectedThemes) {
  const entry = manifest.contributes?.themes?.find((theme) => theme.label === expected.label);
  if (!entry) {
    fail(`Missing theme registration: ${expected.label}`);
    continue;
  }
  if (entry.path !== expected.path || entry.uiTheme !== expected.uiTheme) {
    fail(`Incorrect registration for ${expected.label}.`);
  }

  const filePath = path.join(root, expected.path.replace(/^\.\//, ''));
  if (!fs.existsSync(filePath)) {
    fail(`Theme file does not exist: ${expected.path}`);
    continue;
  }

  let theme;
  try {
    theme = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    fail(`Invalid JSON in ${expected.path}: ${error.message}`);
    continue;
  }

  if (!theme.name || !theme.type || !Array.isArray(theme.tokenColors)) {
    fail(`Theme metadata or tokenColors are missing in ${expected.path}`);
  }
  if (!theme.colors || typeof theme.colors !== 'object') {
    fail(`Workbench colors are missing in ${expected.path}`);
  }

  for (const [index, rule] of theme.tokenColors.entries()) {
    if (!rule.scope || !rule.settings || !rule.settings.foreground) {
      fail(`Incomplete TextMate rule ${index + 1} in ${expected.path}`);
    }
  }
}

const forbiddenVariant = manifest.contributes?.themes?.some((theme) => /mist/i.test(theme.label));
if (forbiddenVariant) fail('The removed Mist variant must not be registered.');

if (process.exitCode) {
  console.error('\nTheme validation failed.');
} else {
  console.log('✓ Porcelain and Porcelain Dark are valid and correctly registered.');
}
