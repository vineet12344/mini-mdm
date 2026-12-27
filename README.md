# Mini MDM

A small educational backend inspired by mobile device management (MDM) systems. It keeps an inventory of devices and lets a client register, list, update and remove them through a JSON REST API.

> This is a learning project. It does not control real devices, and it is not connected to or affiliated with any commercial product.

**Status:** Stage 1 (device CRUD, in-memory). See [Roadmap](#roadmap).

## Requirements

- Node.js 20 or newer

## Getting started

```bash
npm install
npm start
```

The server listens on `http://localhost:3000`.

## Running the tests

```bash
npm test
```

This runs the unit tests for the request validators using Node's built-in test runner (`node --test`).

## API

All request and response bodies are JSON.

| Method | Path | Description | Success | Errors |
|---|---|---|---|---|
| GET | `/` | Welcome message | `200` | |
| GET | `/health` | Health check | `200` | |
| GET | `/devices` | List all devices | `200` | |
| GET | `/devices/:id` | Get one device | `200` | `404` |
| POST | `/devices` | Register a new device | `201` | `400` |
| PATCH | `/devices/:id` | Update a device's `online` status | `200` | `400`, `404` |
| DELETE | `/devices/:id` | Remove a device | `204` (no body) | `404` |

### Device object

```json
{
  "id": 1,
  "name": "Pixel 8",
  "os": "android",
  "online": false
}
```

### Register a device: `POST /devices`

Request body:

```json
{ "name": "Galaxy S23", "os": "android" }
```

Rules:

- `name` must be a non-empty string (whitespace-only names are rejected).
- `os` must be `"android"` or `"ios"`.
- `id` and `online` are controlled by the server. A new device always gets the next free `id` and starts with `online: false`. Any other fields in the request are ignored.

Response `201`:

```json
{ "device": { "id": 3, "name": "Galaxy S23", "os": "android", "online": false } }
```

### Update online status: `PATCH /devices/:id`

Request body:

```json
{ "online": true }
```

`online` must be a boolean (`true` or `false`). Only `online` can be changed; other fields in the body are ignored.

Response `200`:

```json
{ "device": { "id": 1, "name": "Pixel 8", "os": "android", "online": true } }
```

### Errors

Errors use a consistent shape:

```json
{ "error": "device not found" }
```

| Status | Meaning |
|---|---|
| `400` | The request body is invalid (the `error` message says what is wrong) |
| `404` | No device exists with that `id` |

## Examples

```bash
# List devices
curl http://localhost:3000/devices

# Register a device
curl -X POST http://localhost:3000/devices \
  -H "Content-Type: application/json" \
  -d '{"name":"Galaxy S23","os":"android"}'

# Mark device 1 as online
curl -X PATCH http://localhost:3000/devices/1 \
  -H "Content-Type: application/json" \
  -d '{"online":true}'

# Remove device 2
curl -X DELETE http://localhost:3000/devices/2
```

On Windows PowerShell, use `curl.exe` instead of `curl`, and put the JSON in a file (`-d "@body.json"`) to avoid quoting problems.

## Project structure

```
server.js            Express app and route handlers
validators.js        Request validation (pure functions)
validators.test.js   Unit tests for the validators
```

## Limitations

- Data is stored in memory and is lost when the server restarts.
- There is no authentication yet.

## Roadmap

1. Device CRUD (current)
2. PostgreSQL storage
3. Authentication (password hashing, sessions or tokens, admin and employee roles)
4. Device management (assign devices to users, simulated lock and wipe requests)
5. Device check-ins and a simple command queue
