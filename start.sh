#!/bin/sh
set -e

cd /app/backend

# Use the platform's database URL if DB_URL is not set explicitly
if [ -z "$DB_URL" ] && [ -n "$DATABASE_URL" ]; then
  export DB_URL="$DATABASE_URL"
  export DB_CONNECTION="${DB_CONNECTION:-mysql}"
fi
# Fallback for a quick trial without a database
if [ -z "$DB_URL" ] && [ -z "$DB_HOST" ]; then
  export DB_CONNECTION=sqlite
  export DB_DATABASE=/app/backend/database/database.sqlite
  touch "$DB_DATABASE"
fi

export SESSION_DRIVER="${SESSION_DRIVER:-file}"
export CACHE_STORE="${CACHE_STORE:-file}"
export QUEUE_CONNECTION="${QUEUE_CONNECTION:-sync}"

php artisan migrate --force
php artisan db:seed --force

php artisan serve --host=127.0.0.1 --port=8001 --no-reload &

cd /app/frontend
exec node node_modules/next/dist/bin/next start -p "${PORT:-3000}"
