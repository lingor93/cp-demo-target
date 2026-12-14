import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(join(here, '..', 'package.json'), 'utf8'));

test('package.json has the exact description', () => {
  // Catches a missing field, a wrong sentence, a trailing space or a changed period.
  assert.equal(pkg.description, 'A tiny demo repository for trying an agent control plane.');
});

test('description is a non-empty string', () => {
  // Catches an empty string or a non-string value such as null or an array.
  assert.equal(typeof pkg.description, 'string');
  assert.ok(pkg.description.length > 0);
});

test('no other package.json fields changed', () => {
  // Catches a renamed or removed name, version, type or scripts entry, and any extra key.
  assert.deepEqual(Object.keys(pkg).sort(), ['description', 'name', 'scripts', 'type', 'version']);
  assert.equal(pkg.name, 'demo-target');
  assert.equal(pkg.version, '1.0.0');
  assert.equal(pkg.type, 'module');
  assert.deepEqual(pkg.scripts, { test: "node --test 'test/**/*.test.js'" });
});
