const assert = require('node:assert')
const { describe, test } = require('node:test')
const middleware = require('../utils/middleware')

describe('auth middleware', () => {
  test('tokenExtractor sets request.token when Bearer header is present', () => {
    const req = {
      get: (header) =>
        header.toLowerCase() === 'authorization' ? 'Bearer my-jwt-token' : null,
    }
    let nextCalled = false
    middleware.tokenExtractor(req, {}, () => {
      nextCalled = true
    })

    assert.strictEqual(req.token, 'my-jwt-token')
    assert.strictEqual(nextCalled, true)
  })

  test('tokenExtractor sets request.token to null when header is missing', () => {
    const req = { get: () => null }
    let nextCalled = false
    middleware.tokenExtractor(req, {}, () => {
      nextCalled = true
    })

    assert.strictEqual(req.token, null)
    assert.strictEqual(nextCalled, true)
  })

  test('userExtractor returns 401 when token is missing', async () => {
    const req = { token: null }
    let statusCode = null
    let jsonBody = null
    const res = {
      status: (code) => {
        statusCode = code
        return {
          json: (body) => {
            jsonBody = body
          },
        }
      },
    }

    await middleware.userExtractor(req, res, () => {})

    assert.strictEqual(statusCode, 401)
    assert.deepStrictEqual(jsonBody, { error: 'token missing' })
  })
})
