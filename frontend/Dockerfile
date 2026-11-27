# --- Build the static site ---
FROM node:24-alpine AS build

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Baked into the bundle at build time. "/api" goes through the nginx proxy below,
# so the browser talks to one origin and no CORS setup is needed.
ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL
# "true" turns on the medicine list, sign in, accounts and admin.
ARG VITE_BACKEND_ENABLED=false
ENV VITE_BACKEND_ENABLED=$VITE_BACKEND_ENABLED
RUN npm run build

# --- Serve it with nginx ---
FROM nginx:stable-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
