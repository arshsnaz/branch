# Multi-app build: build React frontend, then run Node backend serving built assets
FROM node:18-alpine AS base
WORKDIR /app

# Install dependencies in a clean environment for both frontend and backend
COPY frontend/package*.json ./frontend/
COPY backend/package*.json ./backend/

RUN cd frontend && npm install \
 && cd ../backend && npm install

# Build frontend
COPY frontend ./frontend
RUN cd frontend && npm run build

# Runtime image
FROM node:18-alpine AS runtime
WORKDIR /app

# Copy backend source
COPY backend ./backend

# Copy frontend build output (kept at /app/frontend/dist for server.js static serving)
COPY --from=base /app/frontend/dist ./frontend/dist

WORKDIR /app/backend
ENV NODE_ENV=production
# Railway will set PORT; default fallback
ENV PORT=3000

EXPOSE 3000
CMD ["npm", "start"]
