FROM node:20-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

FROM node:20-alpine AS backend
WORKDIR /app
COPY backend/package*.json ./
RUN apk add --no-cache python3 make g++
RUN npm install --production
COPY backend/ ./
# Copy built frontend into backend's public directory
COPY --from=frontend-build /app/frontend/dist ./public

EXPOSE 8080
ENV PORT=8080

CMD ["node", "server.js"]
