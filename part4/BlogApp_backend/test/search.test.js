const assert = require('node:assert')
const { describe, test } = require('node:test')
const { escapeRegex } = require('../utils/search')

describe('escapeRegex', () => {
  test('escapes regex special characters', () => {
    assert.strictEqual(escapeRegex('C++ (2026)?'), 'C\\+\\+ \\(2026\\)\\?')
  })

  test('leaves normal text unchanged', () => {
    assert.strictEqual(escapeRegex('react testing'), 'react testing')
  })

  test('builds a safe case-insensitive pattern', () => {
    const regex = new RegExp(escapeRegex('a.b*c'), 'i')

    assert.strictEqual(regex.test('A.B*C'), true)
    assert.strictEqual(regex.test('axbxc'), false)
  })
})
