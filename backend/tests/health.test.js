import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getApiHealth, getDbHealthResponse } from '../src/utils/health.js';

describe('health utility tests', () => {
  it('returns correct API health response', () => {
    const result = getApiHealth();
    assert.deepEqual(result, {
      status: 'ok',
      service: 'BoardLink API',
    });
  });

  it('returns 200 when database is connected', () => {
    const result = getDbHealthResponse(true);
    assert.equal(result.statusCode, 200);
    assert.deepEqual(result.body, {
      status: 'ok',
      database: 'connected',
    });
  });

  it('returns 503 when database is disconnected', () => {
    const result = getDbHealthResponse(false);
    assert.equal(result.statusCode, 503);
    assert.deepEqual(result.body, {
      status: 'error',
      database: 'disconnected',
      message: 'Database connection is currently unavailable.',
    });
  });
});
