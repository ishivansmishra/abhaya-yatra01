Development setup (local SQLite + Prisma)

1. Install dependencies

```powershell
pnpm install
```

2. Initialize Prisma DB and generate client

```powershell
npx prisma migrate dev --name init --preview-feature
npx prisma generate
```

3. Start development server

```powershell
pnpm dev
```

Notes:
- Ensure `DATABASE_URL` is set in `.env` or use the provided `.env.example`.
- This project adds a minimal Prisma schema and API routes for demo purposes.
 - To disable automatic middleware redirects during development set `REQUIRE_AUTH=false` in `.env` (default is false).
