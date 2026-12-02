# Single-service image: Next.js (public, $PORT) + Laravel API (internal :8001)
FROM php:8.3-cli

RUN apt-get update \
    && apt-get install -y --no-install-recommends git unzip libzip-dev libpq-dev \
    && docker-php-ext-install pdo_mysql pdo_pgsql zip \
    && rm -rf /var/lib/apt/lists/*

# Node.js (copied from the official image)
COPY --from=node:22-bookworm-slim /usr/local/bin/node /usr/local/bin/node
COPY --from=node:22-bookworm-slim /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
    && ln -s /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /app

# Backend dependencies
COPY backend/composer.json backend/composer.lock backend/
RUN cd backend && composer install --no-dev --no-scripts --no-autoloader --no-interaction

# Frontend dependencies
COPY frontend/package.json frontend/package-lock.json frontend/
RUN cd frontend && npm ci

COPY backend backend
COPY frontend frontend
RUN cd backend && composer dump-autoload --optimize --no-dev --no-interaction \
    && mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views storage/logs bootstrap/cache

# The browser calls /api on the same origin; Next.js proxies it to Laravel.
ENV INTERNAL_API_URL=http://127.0.0.1:8001/api
RUN cd frontend && npm run build

COPY start.sh /app/start.sh
RUN chmod +x /app/start.sh

ENV APP_ENV=production APP_DEBUG=false
EXPOSE 3000
CMD ["/app/start.sh"]
