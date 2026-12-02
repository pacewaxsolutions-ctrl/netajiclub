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

## Admin (payment status)

Payments (UPI / cash) are handled by the club admin outside the site. The admin
logs in at `/admin`, sees every registration and marks players **Paid** or
**Pending**. The public players table shows this status in its last column.

Set these environment variables on the backend (they are applied by
`php artisan db:seed`, which the container runs on start):

    ADMIN_EMAIL=you@example.com
    ADMIN_PASSWORD=<a strong password>
    ADMIN_NAME=Club Admin        # optional

API: `POST /api/admin/login`, `GET /api/admin/registrations`,
`PATCH /api/admin/registrations/{id}` (Bearer token; status = `pending|paid`).
