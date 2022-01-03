FROM node:16-alpine as build-stage
RUN npm i -g npm@latest
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:stable-alpine
WORKDIR /app
COPY --from=build-stage --chown=nginx:nginx /app/dist /app
EXPOSE 8888
USER nginx
