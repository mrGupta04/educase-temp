# School Management API (Node.js + Express + MySQL)

This project implements two APIs:

- `POST /addSchool` to add a school
- `GET /listSchools` to list schools sorted by distance from a user location

## Tech Stack

- Node.js
- Express.js
- MySQL

## Project Structure

```text
.
|-- db/
|   `-- schema.sql
|-- postman/
|   `-- School-Management.postman_collection.json
|-- src/
|   |-- config/
|   |   `-- db.js
|   |-- controllers/
|   |   `-- schoolController.js
|   |-- routes/
|   |   `-- schoolRoutes.js
|   |-- utils/
|   |   |-- distance.js
|   |   `-- validation.js
|   |-- app.js
|   `-- server.js
|-- .env.example
`-- package.json
```

## Database Setup

1. Create the database and table:

```sql
SOURCE db/schema.sql;
```

If `SOURCE` does not work in your setup, copy-paste the SQL from `db/schema.sql` and run it manually.

## Environment Variables

1. Create a `.env` file from `.env.example`.
2. Fill in your MySQL credentials.

Example:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_management
```

## Run Locally

```bash
npm install
npm run dev
```

or

```bash
npm start
```

Server starts at `http://localhost:3000`.

## API Details

### 1) Add School

- Method: `POST`
- Endpoint: `/addSchool`
- Body:

```json
{
  "name": "Green Valley High School",
  "address": "123 Main Street, New Delhi",
  "latitude": 28.6139,
  "longitude": 77.2090
}
```

Success response (`201`):

```json
{
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Green Valley High School",
    "address": "123 Main Street, New Delhi",
    "latitude": 28.6139,
    "longitude": 77.209
  }
}
```

Validation response (`400`):

```json
{
  "message": "Validation failed",
  "errors": [
    "name is required and must be a non-empty string",
    "latitude must be a valid number between -90 and 90"
  ]
}
```

### 2) List Schools

- Method: `GET`
- Endpoint: `/listSchools`
- Query params:
  - `latitude` (or `lat`)
  - `longitude` (or `lon` / `lng`)

Example:

```http
GET /listSchools?latitude=28.6139&longitude=77.2090
```

Success response (`200`):

```json
{
  "message": "Schools fetched successfully",
  "count": 2,
  "user_location": {
    "latitude": 28.6139,
    "longitude": 77.209
  },
  "data": [
    {
      "id": 1,
      "name": "Green Valley High School",
      "address": "123 Main Street, New Delhi",
      "latitude": 28.6139,
      "longitude": 77.209,
      "distance_km": 0
    }
  ]
}
```

## Postman Collection

Import:

- `postman/School-Management.postman_collection.json`

Set collection variable:

- `baseUrl` = `http://localhost:3000` (or your deployed URL)

To share via a link in Postman:

1. Import the collection.
2. Open collection menu `...` -> `Share`.
3. Generate a public/shared link and include it in your submission.

## Deployment (Suggested)

You can deploy this API on:

- Render (Web Service + MySQL from another provider)
- Railway
- Cyclic
- Any VPS that supports Node.js and MySQL connectivity

Deployment checklist:

1. Push code to GitHub.
2. Create a Node.js web service.
3. Set all environment variables from `.env.example`.
4. Ensure MySQL instance is reachable by your deployment platform.
5. Run `db/schema.sql` on the production database.
6. Verify:
   - `POST /addSchool`
   - `GET /listSchools?latitude=...&longitude=...`
   - `GET /health`

### Render Quick Deploy

This project includes `render.yaml` for faster setup.

1. Push code to GitHub.
2. In Render, create service from repository (Blueprint or Web Service).
3. Set environment variables:
   - `DB_HOST`
   - `DB_PORT`
   - `DB_USER`
   - `DB_PASSWORD`
   - `DB_NAME`
4. Deploy and verify:
   - `/health`
   - `/addSchool`
   - `/listSchools?latitude=...&longitude=...`

## Deliverables Mapping

- Source code repository: this project
- Live endpoints: deploy using the deployment checklist above
- Postman collection: `postman/School-Management.postman_collection.json`
- Final handoff template: `DELIVERABLES.md`
