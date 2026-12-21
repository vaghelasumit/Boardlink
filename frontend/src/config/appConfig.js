// Frontend configuration file.
// Only public values (prefixed with VITE_) belong here. Never add secrets.

const DEFAULT_API_URL = 'http://localhost:5000';

const envApiUrl = import.meta.env.VITE_API_URL;
const cleanedUrl =
  typeof envApiUrl === 'string' && envApiUrl.trim() !== ''
    ? envApiUrl.trim().replace(/\/+$/, '').replace(/\/api$/, '')
    : DEFAULT_API_URL;

export const API_URL = cleanedUrl;

