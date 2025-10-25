# Users CRUD API

A simple REST API for managing users with basic CRUD operations.

## Features

- Create, Read, Update, Delete users
- UUID-based user IDs
- Email validation
- Age validation (0-150)
- Proper HTTP status codes
- Error handling
- In-memory storage using HashMap

## User Schema

```json
{
  "id": "uuid",
  "name": "string",
  "email": "string (valid email)",
  "age": "integer (0-150)",
  "createdAt": "ISO string",
  "updatedAt": "ISO string"
}
```

## API Endpoints

### GET /users
Get all users
- **Response**: 200 OK with array of users

### GET /users/:id
Get user by ID
- **Response**: 200 OK with user data or 404 Not Found

### POST /users
Create new user
- **Body**: `{ "name": "string", "email": "string", "age": number }`
- **Response**: 201 Created with user data or 400 Bad Request

### PUT /users/:id
Update user (partial updates allowed)
- **Body**: `{ "name"?: "string", "email"?: "string", "age"?: number }`
- **Response**: 200 OK with updated user or 404 Not Found or 400 Bad Request

### DELETE /users/:id
Delete user
- **Response**: 200 OK with success message or 404 Not Found

## Installation & Usage

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

3. For development with auto-reload:
```bash
npm run dev
```

The server will run on port 3000 by default.

## Example Usage

### Create a user
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com", "age": 30}'
```

### Get all users
```bash
curl http://localhost:3000/users
```

### Get user by ID
```bash
curl http://localhost:3000/users/{user-id}
```

### Update user
```bash
curl -X PUT http://localhost:3000/users/{user-id} \
  -H "Content-Type: application/json" \
  -d '{"name": "Jane Doe", "age": 31}'
```

### Delete user
```bash
curl -X DELETE http://localhost:3000/users/{user-id}
```

## Error Responses

All error responses follow this format:
```json
{
  "success": false,
  "error": "Error message",
  "details": ["Validation error details (if applicable)"]
}
```