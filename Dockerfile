FROM node:22-alpine AS base
WORKDIR /app

FROM base AS deps
RUN apk add --no-cache libc6-compat openssl
COPY package*.json ./
COPY prisma ./prisma
RUN npm ci

FROM deps AS build
COPY tsconfig.json ./
COPY vitest.config.ts ./
COPY src ./src
COPY prisma ./prisma
RUN npm run generate

FROM base AS runtime
RUN apk add --no-cache libc6-compat openssl
ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

COPY package*.json ./
COPY prisma ./prisma
COPY src ./src
COPY tsconfig.json ./
COPY vitest.config.ts ./

RUN npm ci

EXPOSE 3000

CMD ["npm", "start"]