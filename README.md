# Promo Codes API

REST API for managing promo codes and their activations.
Stack: NestJS · TypeScript · TypeORM · PostgreSQL · Swagger

## Getting Started

### 1. Clone the repository and install dependencies

```bash
git clone <repo>
cd promo-api
npm install
```

### 2. Environment variables

```bash
cp .env.example .env
# Edit .env if needed
```

### 3. Start PostgreSQL via Docker

```bash
docker compose up -d
```

### 4. Run the application

```bash
# Development (watch mode)
npm run start:dev

# Production
npm run build && npm start
```

API is available at `http://localhost:3000`  
Swagger UI: `http://localhost:3000/api/docs`

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/promo-codes` | Create a promo code |
| `GET` | `/promo-codes` | List all promo codes |
| `GET` | `/promo-codes/:id` | Get a promo code by ID |
| `POST` | `/activations` | Activate a promo code |
| `GET` | `/activations/promo-code/:code` | List activations for a promo code |

## Example Requests

```bash
# Create a promo code
curl -X POST http://localhost:3000/promo-codes \
  -H "Content-Type: application/json" \
  -d '{"code":"SUMMER25","discount":25,"activationLimit":100,"expiresAt":"2026-12-31T23:59:59Z"}'

curl -X POST http://localhost:3000/activations \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","code":"SUMMER25"}'
```

## Linter

```bash
npm run lint
```

## Project Structure
promo-api/
├── src/
│ ├── main.ts
│ ├── app.module.ts
│ ├── promo-codes/
│ │ ├── promo-code.entity.ts
│ │ ├── promo-codes.service.ts
│ │ ├── promo-codes.controller.ts
│ │ ├── promo-codes.module.ts
│ │ └── dto/create-promo-code.dto.ts
│ ├── activations/
│ │ ├── activation.entity.ts
│ │ ├── activations.service.ts
│ │ ├── activations.controller.ts
│ │ ├── activations.module.ts
│ │ └── dto/create-activation.dto.ts
│ └── common/
│ └── filters/http-exception.filter.ts
├── docker-compose.yml
├── .env.example
├── .eslintrc.js
├── .prettierrc
├── nest-cli.json
├── tsconfig.json
├── package.json
└── README.md


## Key Design Decisions

- **Pessimistic write lock** (`FOR UPDATE`) inside a transaction — prevents race conditions
  when multiple requests try to activate the same promo code simultaneously
- **Unique composite index** `(promoCodeId, email)` at the database level — acts as a
  final guard even if the application-level check is bypassed
- **AllExceptionsFilter** catches PostgreSQL error code `23505` (unique violation) and
  returns `409 Conflict` instead of `500 Internal Server Error`
- **ValidationPipe** with `whitelist: true` — unknown fields are stripped automatically
- `synchronize: true` is enabled in development only — use migrations in production