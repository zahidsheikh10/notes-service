# Use official Node image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (all for build; prod stage will prune)
RUN npm ci

# Copy source code
COPY . .

# Build TypeScript (needed for production run)
RUN npm run build

# Expose port
EXPOSE 3000

# Run the built app (production), not dev server
CMD ["npm", "run", "start"]
