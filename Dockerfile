ARG NODE_IMAGE=node:22.13.1-alpine3.21

# ========== builder state ==========

FROM ${NODE_IMAGE} AS builder
WORKDIR /app

COPY package.json pnpm-lock.yaml ./

ARG NEXT_PUBLIC_SERVER_ENV

ENV NEXT_PUBLIC_SERVER_ENV=${NEXT_PUBLIC_SERVER_ENV}

RUN npm install -g pnpm

RUN pnpm install

COPY . .

RUN NEXT_PUBLIC_SERVER_ENV=__SERVER_ENV__ \
    pnpm run build

# ========== production state ==========

FROM ${NODE_IMAGE} AS production

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules node_modules

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 3000

CMD ["/entrypoint.sh"]
