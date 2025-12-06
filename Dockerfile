# Step 1: Build stage
FROM node:18 AS build
WORKDIR /app

# Copy package files and install dependencies first (for caching)
COPY frontend/package*.json ./
COPY frontend/vite.config.js ./
RUN npm install

# Copy the rest of the frontend
COPY frontend/ .

# If you need env variables for build:
# ARG VITE_API_KEY
# ENV VITE_API_KEY=${VITE_API_KEY}

# Build the app
RUN npm run build

# Step 2: Serve with nginx
FROM nginx:stable-alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
