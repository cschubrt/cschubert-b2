ARG NODE_VERSION=24.12.0-alpine
ARG NGINX_VERSION=alpine3.22

FROM node:${NODE_VERSION} AS builder

# conatiner directory
WORKDIR /app

# cached 
COPY package.json package-lock.json ./

# dependencies
RUN --mount=type=cache,target=/root/.npm npm ci

# everything else
COPY . .

# /app/dist
RUN npm run build

# s2

FROM nginxinc/nginx-unprivileged:${NGINX_VERSION} AS runner

COPY nginx/nginx.conf /etc/nginx/nginx.conf

# copy build files to nginx html directory
COPY --chown=nginx:nginx --from=builder /app/dist /usr/share/nginx/html

USER nginx

EXPOSE 8080

ENTRYPOINT ["nginx", "-c", "/etc/nginx/nginx.conf"]
CMD ["-g", "daemon off;"]