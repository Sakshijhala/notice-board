# Reno Notice Board

A full CRUD notice board built with Next.js (Pages Router), Prisma, and MySQL, for the Reno Platforms web development assignment.

## Tech stack

- **Framework:** Next.js 14, Pages Router
- **Database access:** Prisma
- **Database:** MySQL (tested against TiDB Cloud's free serverless tier)
- **Styling:** Tailwind CSS

## Features

- List, create, edit, and delete notices.
- Notices are responsive cards on both phone and desktop.
- Urgent notices are sorted above Normal notices **by the database query** (`orderBy` in `lib/notices.js`) — not by sorting an array in the browser. This works by declaring the `Priority` enum as `URGENT` before `NORMAL` in `prisma/schema.prisma`; MySQL enums sort by declaration order, so `ORDER BY priority ASC` naturally floats Urgent notices to the top.
- Urgent notices show a red "Urgent" badge.
- Create, update, and delete all go through API routes under `pages/api/notices/`, with server-side validation (required fields, valid category/priority, valid date) independent of the browser-side form checks.
- Deleting a notice requires a confirmation dialog.
- Optional image upload per notice (bonus): images are resized/compressed client-side and stored as a base64 data URL.

## Running locally

1. **Clone and install**
   ```bash
   git clone <your-repo-url>
   cd reno-notice-board
   npm install
   ```

2. **Set up a free hosted MySQL database.** Recommended: [TiDB Cloud](https://tidbcloud.com) (free serverless tier, MySQL-compatible). Neon or Supabase (Postgres) also work if you change the `provider` in `prisma/schema.prisma` to `postgresql`.

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set `DATABASE_URL` to your database's connection string.

4. **Push the schema to your database**
   ```bash
   npx prisma db push
   ```

5. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Deploying

1. Push this repository to a **public** GitHub repo.
2. Import it into [Vercel](https://vercel.com) (Hobby/free tier).
3. Add the `DATABASE_URL` environment variable in the Vercel project settings (same value as your local `.env`).
4. Deploy. Vercel runs `prisma generate` automatically via the `postinstall` script and `prisma generate` again via the `build` script.

## Project structure

```
prisma/schema.prisma        # Notice model + Priority/Category enums
lib/prisma.js               # Prisma client singleton
lib/notices.js              # Shared DB-access functions (used by API routes and SSR pages)
lib/validate.js             # Server-side validation, source of truth for required fields/date/enum checks
pages/index.js               # Notice board list (SSR, urgent-first)
pages/notices/new.js         # Create notice
pages/notices/[id]/edit.js   # Edit notice (SSR-prefilled)
pages/api/notices/index.js   # GET (list), POST (create)
pages/api/notices/[id].js    # GET (one), PUT (update), DELETE
components/NoticeForm.js     # Shared form for create + edit
components/NoticeCard.js     # Responsive notice card
components/ConfirmDialog.js  # Delete confirmation modal
```

## One thing I'd improve with more time

Move image storage off the database entirely — right now images are stored as base64 text directly in the `Notice.image` column, which is the simplest option on a free-tier stack with no object storage configured. With more time I'd wire up a free tier of Vercel Blob or Cloudinary and store just the URL, which would keep the database lighter and make image loads faster.

## Where and how AI was used

This project was built with AI assistance (Claude). AI was used to scaffold the full project structure (Prisma schema, API routes, pages, and components) based on the assignment's written requirements, including working out the MySQL-enum-ordering approach for database-side Urgent-first sorting. All code was reviewed for correctness against the assignment spec (hard rules, required stack, validation location) before submission. No AI tool was used to generate the assignment's written spec or to fabricate test results — the build was verified by running `next build` locally.
