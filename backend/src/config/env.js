// Reads and validates backend environment variables.
// Keeping this in a separate function makes unit testing easy.

export function loadConfig(env = process.env) {
  const nodeEnv = env.NODE_ENV ? env.NODE_ENV.trim() : 'development';

  // Read and validate PORT (must be a whole number from 1 to 65535)
  const rawPort = env.PORT === undefined ? '5000' : String(env.PORT).trim();
  if (!/^\d+$/.test(rawPort)) {
    throw new Error('Invalid PORT: must be a number between 1 and 65535.');
  }

  const port = Number(rawPort);
  if (port < 1 || port > 65535) {
    throw new Error('Invalid PORT: must be a number between 1 and 65535.');
  }

  // MONGODB_URI is required
  const mongoUri = env.MONGODB_URI ? env.MONGODB_URI.trim() : '';
  if (!mongoUri) {
    throw new Error('Missing required environment variable: MONGODB_URI.');
  }
  if (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://')) {
    throw new Error('Invalid MONGODB_URI: must start with mongodb:// or mongodb+srv://.');
  }

  // FRONTEND_URL is used for CORS
  const rawFrontendUrl = env.FRONTEND_URL
    ? env.FRONTEND_URL.trim()
    : 'http://localhost:5173';

  let frontendOrigin;
  try {
    const parsedUrl = new URL(rawFrontendUrl);
    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      throw new Error('Unsupported protocol');
    }
    frontendOrigin = parsedUrl.origin;
  } catch {
    throw new Error('Invalid FRONTEND_URL: must be a valid http or https URL.');
  }

  return {
    nodeEnv,
    port,
    frontendUrl: frontendOrigin,
    mongoUri,
  };
}

