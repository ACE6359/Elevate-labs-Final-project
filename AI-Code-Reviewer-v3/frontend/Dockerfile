# ---------- Stage 1: Build React App with Node ----------
    FROM node:20-alpine AS build

    WORKDIR /app
    
    # Copy package files and install dependencies
    COPY package.json ./
    RUN npm install --legacy-peer-deps
    
    # Copy all source files
    COPY . .
    
    # Build the app
    RUN npm run build
    
    # ---------- Stage 2: Serve with Nginx ----------
    FROM nginx:alpine
    
    # Remove default nginx content
    RUN rm -rf /usr/share/nginx/html/*
    
    # Copy build output from Stage 1 (Vite outputs to 'dist')
    COPY --from=build /app/dist /usr/share/nginx/html
    
    # Expose port 80
    EXPOSE 80
    
    # Start nginx
    CMD ["nginx", "-g", "daemon off;"]
    