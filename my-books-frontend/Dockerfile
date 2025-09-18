# ----------- STAGE 1: Build -----------
FROM node:18-alpine AS build

WORKDIR /app

# Copiamos dependencias primero (cacheo)
COPY package*.json ./
RUN npm install

# Copiamos todo el proyecto y construimos
COPY . .
RUN npm run build


# ----------- STAGE 2: Run -----------
FROM nginx:stable-alpine

# Eliminamos la config por defecto de Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copiamos el build de Vite
COPY --from=build /app/dist /usr/share/nginx/html

# Copiamos un archivo de config para SPA (React Router)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
