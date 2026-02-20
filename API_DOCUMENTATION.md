# API DOCUMENTATION

Base URL: `http://localhost:8000/api/v1`

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "securepassword123",
  "role": "user"
}
```

**Response:** `201 Created`
```json
{
  "id": "uuid-string",
  "email": "user@example.com",
  "username": "johndoe",
  "role": "user"
}
```

**Errors:**
- `400` - Email or username already exists
- `422` - Validation error

---

### Login
**POST** `/auth/login`

**Request Body:** (application/x-www-form-urlencoded)
```
username=johndoe&password=securepassword123
```

**Response:** `200 OK`
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

**Errors:**
- `401` - Invalid credentials

---

### Get Current User
**GET** `/auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "id": "uuid-string",
  "email": "user@example.com",
  "username": "johndoe",
  "role": "user"
}
```

---

## Task Endpoints

### Create Task
**POST** `/tasks`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Complete project",
  "description": "Finish the task management system",
  "status": "pending"
}
```

**Response:** `201 Created`
```json
{
  "id": "uuid-string",
  "title": "Complete project",
  "description": "Finish the task management system",
  "status": "pending",
  "owner_id": "user-uuid",
  "created_at": "2024-01-15T10:30:00"
}
```

---

### Get All Tasks
**GET** `/tasks?skip=0&limit=100`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
[
  {
    "id": "uuid-string",
    "title": "Complete project",
    "description": "Finish the task management system",
    "status": "pending",
    "owner_id": "user-uuid",
    "created_at": "2024-01-15T10:30:00"
  }
]
```

**Note:** Users see only their tasks, Admins see all tasks

---

### Get Task by ID
**GET** `/tasks/{task_id}`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `200 OK`
```json
{
  "id": "uuid-string",
  "title": "Complete project",
  "description": "Finish the task management system",
  "status": "pending",
  "owner_id": "user-uuid",
  "created_at": "2024-01-15T10:30:00"
}
```

**Errors:**
- `404` - Task not found or access denied

---

### Update Task
**PUT** `/tasks/{task_id}`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Updated title",
  "status": "completed"
}
```

**Response:** `200 OK`
```json
{
  "id": "uuid-string",
  "title": "Updated title",
  "description": "Finish the task management system",
  "status": "completed",
  "owner_id": "user-uuid",
  "created_at": "2024-01-15T10:30:00"
}
```

---

### Delete Task
**DELETE** `/tasks/{task_id}`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** `204 No Content`

**Errors:**
- `404` - Task not found or access denied

---

## User Management Endpoints

### Delete User (Admin Only)
**DELETE** `/users/{user_id}`

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:** `204 No Content`

**Errors:**
- `403` - Not enough permissions
- `404` - User not found

---

## Status Codes

- `200` - Success
- `201` - Created
- `204` - No Content (successful deletion)
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Internal Server Error

---

## Authentication

All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

Token expires after 30 minutes.

---

## Interactive Documentation

Visit `http://localhost:8000/api/v1/docs` for Swagger UI
Visit `http://localhost:8000/api/v1/redoc` for ReDoc
