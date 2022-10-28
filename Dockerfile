# Build stage
FROM FROM node:16.18.0-alpine AS build-stage
WORKDIR /app
COPY package.json yarn.lock ./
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