# Build stage
FROM node:22-alpine as builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

# Production stage
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
# Install production dependencies only
RUN npm install --production

# Copy built assets from builder stage
COPY --from=builder /app/dist ./dist
# Copy server script
COPY server.js .

EXPOSE 8080

CMD ["node", "server.js"]
