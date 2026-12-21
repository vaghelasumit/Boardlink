// Simple helper functions for API and database health responses.

export function getApiHealth() {
  return {
    status: 'ok',
    service: 'BoardLink API',
  };
}

export function getDbHealthResponse(isConnected) {
  if (isConnected) {
    return {
      statusCode: 200,
      body: {
        status: 'ok',
        database: 'connected',
      },
    };
  }

  return {
    statusCode: 503,
    body: {
      status: 'error',
      database: 'disconnected',
      message: 'Database connection is currently unavailable.',
    },
  };
}

