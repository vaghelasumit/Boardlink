# Use Node.js 22 LTS (lightweight Alpine image)
FROM node:22-alpine

WORKDIR /app

# Copy package files first and install dependencies
COPY backend/package*.json ./
RUN npm ci

# Copy backend source files
COPY backend/src ./src
COPY backend/eslint.config.js ./eslint.config.js

ENV NODE_ENV=development
ENV PORT=5000

EXPOSE 5000

# Start backend in development watch mode
CMD ["npm", "run", "dev"]
