# Stage 1 — build
FROM oven/bun:1 AS builder
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .

# Analytics are off unless these are set
ARG UMAMI_URL UMAMI_WEBSITE_ID UMAMI_HEATMAPS
RUN bun run build

# Stage 2 — serve
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
