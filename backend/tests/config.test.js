import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { loadConfig } from '../src/config/env.js';

describe('environment configuration tests', () => {
  it('loads valid environment variables', () => {
    const config = loadConfig({
      NODE_ENV: 'development',
      PORT: '5000',
      FRONTEND_URL: 'http://localhost:5173',
      MONGODB_URI: 'mongodb://127.0.0.1:27017/boardlink',
    });

    assert.deepEqual(config, {
      nodeEnv: 'development',
      port: 5000,
      frontendUrl: 'http://localhost:5173',
      mongoUri: 'mongodb://127.0.0.1:27017/boardlink',
    });
  });

  it('uses default values when optional variables are missing', () => {
    const config = loadConfig({
      MONGODB_URI: 'mongodb://127.0.0.1:27017/boardlink',
    });

    assert.equal(config.nodeEnv, 'development');
    assert.equal(config.port, 5000);
    assert.equal(config.frontendUrl, 'http://localhost:5173');
  });

  it('throws an error when MONGODB_URI is missing', () => {
    assert.throws(() => {
      loadConfig({ PORT: '5000' });
    }, /Missing required environment variable: MONGODB_URI/);
  });

  it('throws an error for invalid port numbers', () => {
    const badPorts = ['', '0', '-10', '70000', 'abc', '5000abc'];

    for (const port of badPorts) {
      assert.throws(() => {
        loadConfig({
          PORT: port,
          MONGODB_URI: 'mongodb://127.0.0.1:27017/boardlink',
        });
      }, /Invalid PORT/);
    }
  });
});
