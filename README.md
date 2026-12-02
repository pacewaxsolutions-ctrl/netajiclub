# Netaji Club

Website with Laravel API (`backend/`) and Next.js frontend (`frontend/`).

Pages: Home, About, Insight, Events, News, Contact. The Events page lists the
**State Level Badminton Championship** with a player admission form.

## Run (two terminals)

Backend (PHP 8.3+, Composer; SQLite by default, change `.env` for MySQL):

    cd backend
    composer install
    cp .env.example .env && php artisan key:generate
    php artisan migrate --seed
    php artisan serve          # http://localhost:8000

Frontend:

    cd frontend
    cp .env.local.example .env.local
    npm install
    npm run dev                # http://localhost:3000

## API

- `GET /api/events`, `GET /api/events/{slug}`
- `POST /api/events/{slug}/register` – player admission form
- `GET /api/news`, `GET /api/news/{slug}`
- `POST /api/contact`
