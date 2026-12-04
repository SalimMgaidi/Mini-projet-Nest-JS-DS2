# Repair Shop API

Backend REST API for an electronics repair and refurbishing company (DS2 mini-project).

## Stack
NestJS, TypeScript (ESM), TypeORM, MySQL (TiDB Cloud), JWT, Bcrypt, Guards, DTOs.

## Setup

```bash
git clone https://github.com/SalimMgaidi/Mini-projet-Nest-JS-DS2.git
cd Mini-projet-Nest-JS-DS2
npm install
cp .env.example .env
```

Fill in `.env` (ask Salim for the real values, sent privately):

```env
DATABASE_URL=
JWT_SECRET=
JWT_EXPIRES_IN=1d
ADMIN_EMAIL=admin@repairshop.com
ADMIN_PASSWORD=123456
```

Run:

```bash
npm run start:dev
```

Never commit `.env`.

## Database
- Shared TiDB Cloud database `repair_shop`.
- Tables are created automatically by TypeORM (`synchronize: true`).
- Entities are in `src/entities/` and registered in `src/database/database.module.ts`.

## Module 1: Auth and Users (done)

| Method | Route | Access |
|---|---|---|
| POST | `/auth/register` | Public (creates TECH; creating ADMIN requires an admin token) |
| POST | `/auth/login` | Public (returns `access_token`) |
| GET | `/users/profile` | ADMIN |

The first admin is created at startup from `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

## Protecting routes

```typescript
// any logged-in user
@UseGuards(JwtAuthGuard)

// admin only
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)

// tech only, with the logged-in user
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.TECH)
create(@Body() dto: CreateInterventionDto, @CurrentUser() user: JwtUser) {}
```

Imports:
- `src/auth/guards/jwt-auth.guard.js`
- `src/auth/guards/roles.guard.js`
- `src/auth/decorators/roles.decorator.js`
- `src/auth/decorators/current-user.decorator.js`
- `src/auth/jwt-user.interface.js` (use `import type`)

Put `@Roles()` on the method, not on the class. 401 = no or invalid token, 403 = wrong role.

## Modules to build

**Parts** (`/parts`, Raed): GET (any user), POST / PATCH / DELETE (ADMIN).

**Devices** (`/devices`, Raed): POST and GET (any user), DELETE (ADMIN).

**Interventions** (`/interventions`, Salim): POST (TECH only).
1. The author is the user from the JWT.
2. In a transaction, check the stock of the requested parts and decrement it. If not enough, return 400.
3. Set the device status to REPAIRING.

Interventions depend on Parts and Devices, so Salim starts it once those two are pushed.

## Conventions
- Local imports end with `.js`.
- Use `import type` for types used in decorated signatures.
- Validate every body with a DTO.
- Never return the `password` field.

## Git workflow
We both work on the `main` branch only. To avoid conflicts:

- Run `git pull` before you start working and before every push.
- Commit small and often, and run the app before each commit.
- Each person works in their own folders:
  - Salim: `src/auth`, `src/users`, `src/database`, `src/entities`, `src/interventions`
  - Raed: `src/parts`, `src/devices`
- Shared files (`src/app.module.ts`, `package.json`) are edited carefully: pull first, change one line, push right away.

```bash
git pull
git add .
git commit -m "feat(parts): add parts CRUD"
git pull
git push
```

If `git pull` reports a conflict, open the marked file, keep both changes, then run `git add .`, `git commit` and `git push`.

## Team
- Salim: Module 1 (Auth and Users), database, Module 4 (Interventions)
- Raed: Module 2 (Parts) and Module 3 (Devices)