# Build stage
FROM node:16.18.0-alpine AS build-stage
WORKDIR /app
# SE COMENTO PORQUE PRESENTA ERROR EN EL yarn.lock AL COMPILAR 
# COPY package.json yarn.lock ./
COPY package.json ./
RUN yarn install
COPY . .
RUN yarn build

# Production stage
FROM nginx:stable-alpine
WORKDIR /app
COPY --from=build-stage --chown=nginx:nginx /app/dist /app
RUN chown -R nginx:nginx /app
EXPOSE 8888
USER nginx
CMD ["nginx", "-g", "daemon off;"]