FROM node:20-slim AS base
WORKDIR /app

# Copy workspace manifests
COPY package.json package-lock.json* ./
COPY apps/web/package.json ./apps/web/
COPY packages/shared/package.json ./packages/shared/

RUN bun install --frozen-lockfile

# Copy source
COPY apps/web ./apps/web
COPY packages/shared ./packages/shared

# Build Astro
WORKDIR /app/apps/web
RUN bun run build

EXPOSE 4321

ENV HOST=0.0.0.0
ENV PORT=4321

# Point to the API — override via Fly secrets
ENV PUBLIC_API_URL=https://my-api.fly.dev

CMD ["bun", "./dist/server/entry.mjs"]