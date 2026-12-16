import assert from 'node:assert/strict'
import test from 'node:test'

import { formatVersion } from './format.ts'

test('formatVersion normalizes prefixes and dev fallback', () => {
  assert.equal(formatVersion('0.1.0'), 'v0.1.0')
  assert.equal(formatVersion('v0.1.0'), 'v0.1.0')
  assert.equal(formatVersion('dev'), 'dev')
  assert.equal(formatVersion(''), 'dev')
  assert.equal(formatVersion(null), 'dev')
})
