# Task Management API - Production Ready

Full-stack application with FastAPI backend, PostgreSQL database, JWT authentication, role-based access control, and React frontend.

## Features

### Backend
- JWT Authentication (30-minute expiration)
- Role-Based Access Control (User/Admin)
- Password hashing with bcrypt
- RESTful API with versioning (/api/v1/)
- PostgreSQL database with SQLAlchemy ORM
- Swagger documentation (auto-generated)
- CORS configuration
- Custom exception handlers
- Logging middleware

### Frontend
- React.js with React Router
- JWT token management
- Login/Register pages
- Task CRUD operations
- Responsive UI

## Tech Stack

- **Backend**: FastAPI, Python 3.11+
- **Database**: PostgreSQL 15
- **ORM**: SQLAlchemy
- **Authentication**: JWT (python-jose), bcrypt (passlib)
- **Frontend**: React 18, Axios

## Project Structure

```
backend/
├── app/
│   ├── main.py
│   ├── config.py
│   ├── database.py
│   ├── models/
│   ├── schemas/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── dependencies/
├── requirements.txt
└── .env

frontend/
├── src/
│   ├── pages/
│   ├── services/
│   ├── App.js
│   └── index.js
├── public/
└── package.json
```

## Quick Setup

### Automated Setup (Windows)

Run the setup script:
```bash
setup.bat
```

### Manual Setup

#### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 15+

#### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. The `.env` file is already configured with default values:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/taskdb
SECRET_KEY=09d25e094faa6ca2556c818166b7a9563b93f7099f6f0f4caa6cf63b88e8d3e7
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

5. Create PostgreSQL database:
```sql
CREATE DATABASE taskdb;
```

6. Run the application:
```bash
uvicorn app.main:app --reload
```

Backend will run on: http://localhost:8000
API Documentation: http://localhost:8000/api/v1/docs

#### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

Frontend will run on: http://localhost:3000

## Running the Application

Use the provided batch scripts:

**Backend:**
```bash
run_backend.bat
```

**Frontend:**
```bash
run_frontend.bat
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user

### Users
- `DELETE /api/v1/users/{user_id}` - Delete user (Admin only)

### Tasks
- `GET /api/v1/tasks` - Get all tasks (filtered by role)
- `POST /api/v1/tasks` - Create task
- `GET /api/v1/tasks/{task_id}` - Get task by ID
- `PUT /api/v1/tasks/{task_id}` - Update task
- `DELETE /api/v1/tasks/{task_id}` - Delete task

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id VARCHAR PRIMARY KEY,
    email VARCHAR UNIQUE NOT NULL,
    username VARCHAR UNIQUE NOT NULL,
    hashed_password VARCHAR NOT NULL,
    role VARCHAR NOT NULL DEFAULT 'user'
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
    id VARCHAR PRIMARY KEY,
    title VARCHAR NOT NULL,
    description VARCHAR,
    status VARCHAR NOT NULL DEFAULT 'pending',
    owner_id VARCHAR NOT NULL REFERENCES users(id),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
```

## Role-Based Access Control

### User Role
- Can create tasks
- Can view own tasks
- Can update own tasks
- Can delete own tasks

### Admin Role
- All user permissions
- Can view all tasks
- Can update all tasks
- Can delete all tasks
- Can delete users

## Security Features

1. **Password Hashing**: bcrypt with salt
2. **JWT Tokens**: 30-minute expiration
3. **CORS**: Configured for localhost:3000
4. **Input Validation**: Pydantic schemas
5. **SQL Injection Protection**: SQLAlchemy ORM
6. **Environment Variables**: Sensitive data in .env

## Testing with Postman

Import `postman_collection.json` into Postman for ready-to-use API tests.

### Example: Register User
```json
POST http://localhost:8000/api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "testuser",
  "password": "password123"
}
```

### Example: Login
```json
POST http://localhost:8000/api/v1/auth/login
Content-Type: application/x-www-form-urlencoded

username=testuser&password=password123
```

### Example: Create Task
```json
POST http://localhost:8000/api/v1/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "My Task",
  "description": "Task description",
  "status": "pending"
}
```

## Create Test Data

Run the test data script to populate the database:
```bash
cd backend
python create_test_data.py
```

This creates:
- Admin user: `admin / admin123`
- Regular user: `user / user123`
- Sample tasks

## Scalability Considerations

### Horizontal Scaling
- Stateless API design allows multiple instances
- JWT tokens eliminate session storage
- Database connection pooling via SQLAlchemy

### Caching
- Redis integration ready for caching
- Can cache user sessions, task lists
- Reduce database load

### Database Optimization
- Indexed columns: email, username
- Foreign key relationships
- Connection pooling

### Load Balancing
- Multiple FastAPI instances behind nginx
- Use process managers like Gunicorn with multiple workers

### Monitoring
- Logging middleware for request tracking
- Health check endpoint: `/health`
- Can integrate with Prometheus/Grafana

### Future Enhancements
- Rate limiting (slowapi)
- Background tasks (Celery)
- File upload (S3 integration)
- WebSocket support for real-time updates
- API versioning strategy
- Database migrations (Alembic)

## Production Deployment

1. Set strong SECRET_KEY
2. Use production database
3. Enable HTTPS
4. Configure proper CORS origins
5. Set up reverse proxy (nginx)
6. Enable database backups
7. Implement rate limiting
8. Add monitoring and logging
9. Use environment-specific configs
10. Enable database migrations

## Documentation

- `README.md` - Setup and overview
- `API_DOCUMENTATION.md` - Complete API reference
- `PROJECT_OVERVIEW.md` - Architecture and design
- `database_schema.sql` - SQL schema
- `postman_collection.json` - API testing collection

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

Your Name - [GitHub Profile](https://github.com/yourusername)

## Acknowledgments

- FastAPI for the amazing web framework
- React team for the frontend library
- PostgreSQL for the robust database

---

**Note**: Remember to update `.env` files with your own credentials before running the application.
