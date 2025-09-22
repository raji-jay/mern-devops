# Use Node 20 Alpine
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package.json package-lock.json ./

# Install only production dependencies
RUN npm ci --only=production

# Copy the rest of the backend code
COPY . .

# Expose port (if your app uses 5000, for example)
EXPOSE 5000

# Start the app
CMD ["npm", "start"]
