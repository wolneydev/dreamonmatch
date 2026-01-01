# Frontend Dockerfile
FROM node:18-alpine

# Set working directory
WORKDIR /app

# Set environment variables for Expo (before installing)
ENV EXPO_NO_DOTENV=1
ENV CI=1
ENV NODE_ENV=development

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy application files
COPY . .

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Change ownership
RUN chown -R nodejs:nodejs /app
USER nodejs

# Expose ports (Expo default ports)
EXPOSE 19000
EXPOSE 19001
EXPOSE 19002
EXPOSE 8081
EXPOSE 19006

# Start Expo development server
# Using environment variables to configure Expo
ENV EXPO_USE_METRO_WORKSPACE_ROOT=1
ENV BROWSER=none
ENV WATCHMAN_DISABLE=1

# Start Expo without opening browser automatically
# --web enables web support
# CI=1 environment variable already set above prevents prompts
CMD ["npx", "expo", "start", "--web"]

