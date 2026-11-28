# AgriKeep Backend

AgriKeep helps farm owners organize farm details, activities, expenses, harvests, and planting schedules. This ITEC 116 prototype uses NestJS, TypeORM, MySQL, JWT, bcrypt, and Postman. The existing XAMPP MariaDB installation also works for local testing.

## Run locally

1. Start MySQL and create an empty database named `agrikeep_db`. On this project's XAMPP setup, start the **MySQL** service and set `DB_TYPE=mariadb`.
2. Run `npm ci`. Copy `.env.example` to `.env`, enter your database connection details, and generate a JWT secret using the command below. Paste its output into `JWT_SECRET`.
3. Run `npm run start:dev`. The API responds at `http://localhost:3000/api/v1`.

```sh
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

TypeORM creates the development tables on startup. You can also import the schema in [submission/agrikeep_schema.sql](submission/agrikeep_schema.sql) into an empty database. The SQL file contains the table definitions and foreign keys.

## Test in Postman

Import [AgriKeep.postman_collection.json](postman/AgriKeep.postman_collection.json) and run the collection in folder order. The collection registers a unique demo account, stores its JWT and record IDs as collection variables, tests CRUD and access control, then deletes the records it created. Run individual requests if you want to keep a demo record visible in the database during your presentation.

- `npm run build` compiles the backend.
- `npm test -- --runInBand` runs the unit tests.
- `npm run test:e2e -- --runInBand` runs the app smoke test with your development database running.

## API

All paths below use `/api/v1`. Register using `POST /farm-owners`, then send your email and password to `POST /auth/login`. Use `Authorization: Bearer <accessToken>` for protected routes. `GET /auth/me` returns the active profile, and `POST /auth/logout` revokes the current session.

Each resource supports `GET` and `POST` on the collection and `GET`, `PUT`, `PATCH`, and `DELETE` on `/:id`.

| Resource | Record key | Scope |
| --- | --- | --- |
| `/farm-owners` | `ownerId` | Registration is public. Admins can list profiles. Owners can access their own profile. |
| `/farms` | `farmId` | Owners manage their own farms. |
| `/farm-activities` | `activityId` | Access follows the parent farm. |
| `/expenses` | `expenseId` | Access follows the parent farm. |
| `/harvests` | `harvestId` | Access follows the parent farm. |
| `/planting-schedules` | `scheduleId` | Access follows the parent farm. |

An administrator provisioned by the database operator can act across accounts. Self-registration always creates a farm owner. Delete child records before deleting a farm, and delete farms before deleting an owner. Auth sessions expire after one hour and are removed when their owner is deleted.
