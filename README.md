# Askaar Crop Care Monorepo

This is a monorepo for the Askaar Crop Care platform, containing the public website, admin panel, and backend API.

## Structure

- `apps/web`: Next.js App Router public website.
- `apps/admin`: Next.js Admin panel.
- `api`: Express + TypeScript backend.
- `scripts`: Utility scripts (seeding, etc.).

## Prerequisites

- Node.js 20+
- pnpm (`npm install -g pnpm`)
- MongoDB (Local or Atlas)

## Getting Started

1.  **Install Dependencies**:
    ```bash
    pnpm install
    ```

2.  **Environment Setup**:
    Copy `.env.example` to `.env` in the root directory and update the values.
    ```bash
    cp .env.example .env
    ```

3.  **Seed Database**:
    Populate the database with initial data (Admin user, sample product).
    ```bash
    pnpm seed
    ```
    *Default Admin Credentials:*
    - Email: `admin@askaar.com`
    - Password: `Admin@123`

4.  **Run Development Server**:
    Starts Web, Admin, and API concurrently.
    ```bash
    pnpm dev
    ```

    - Web: [http://localhost:3000](http://localhost:3000)
    - Admin: [http://localhost:3001](http://localhost:3001)
    - API: [http://localhost:4000](http://localhost:4000)

## Deployment

- **Frontend (Web & Admin)**: Deploy to Vercel. Ensure `NEXT_PUBLIC_API_URL` is set to your production API URL.
- **Backend (API)**: Deploy to Render, DigitalOcean, or AWS. Set all environment variables from `.env`.
- **Storage**: For production, configure S3 variables in `.env`. The system automatically switches from local storage to S3 when credentials are present.

## API Documentation

OpenAPI documentation is available at `docs/openapi.yaml`. You can import this file into Postman or Swagger UI.

## Testing

```bash
pnpm test
```
