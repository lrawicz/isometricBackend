# ---- Etapa de Construcción (Builder) ----
FROM node:24-alpine AS builder

WORKDIR /usr/src/app

COPY package*.json ./

# Instala todas las dependencias, incluyendo devDependencies para la compilación
RUN npm install

COPY . .

# Compila TypeScript a JavaScript
RUN npm run build

# ---- Etapa de Producción (Final) ----
FROM node:24-alpine

WORKDIR /usr/src/app

COPY package*.json ./
# Instala solo dependencias de producción
RUN npm ci --only=production

COPY --from=builder /usr/src/app/build ./build

EXPOSE 3000

CMD [ "npm", "start" ]