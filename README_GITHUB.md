# Task Management API

![Python](https://img.shields.io/badge/python-3.11+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109.0-green.svg)
![React](https://img.shields.io/badge/React-18.2.0-blue.svg)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

A production-ready full-stack Task Management application with FastAPI backend, PostgreSQL database, JWT authentication, role-based access control, and React frontend.

## ✨ Features

### Backend
- 🔐 JWT Authentication (30-minute expiration)
- 👥 Role-Based Access Control (User/Admin)
- 🔒 Password hashing with bcrypt
- 🚀 RESTful API with versioning (/api/v1/)
- 💾 PostgreSQL database with SQLAlchemy ORM
- 📚 Auto-generated Swagger documentation
- 🌐 CORS configuration
- ⚠️ Custom exception handlers
- 📝 Request logging middleware

### Frontend
- ⚛️ React.js with React Router
- 🎫 JWT token management
- 📱 Responsive UI
- ✅ Task CRUD operations
- 🔄 Real-time updates

## 🛠️ Tech Stack

- **Backend**: FastAPI, Python 3.11+
- **Database**: PostgreSQL 15
- **ORM**: SQLAlchemy
- **Authentication**: JWT (python-jose), bcrypt (passlib)
- **Frontend**: React 18, Axios

## 📁 Project Structure

```
backend/
├── app/
│   ├── main.py              # FastAPI application
│   ├── config.py            # Configuration
│   ├── database.py          # Database connection
│   ├── models/              # SQLAlchemy models
│   ├── schemas/             # Pydantic schemas
│   ├── routes/              # API endpoints
│   ├── services/            # Business logic
│   ├── utils/               # Utilities
│   └── dependencies/        # Dependencies
├── requirements.txt
└── .env.example

frontend/
├── src/
│   ├── pages/               # React pages
│   ├── services/            # API services
│   ├── App.js
│   └── index.js
├── public/
└── package.json
```

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 15+

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/task-management-api.git
cd task-management-api
```

2. **Backend Setup**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Update .env with your database credentials
```

3. **Create Database**
```sql
CREATE DATABASE taskdb;
```

4. **Frontend Setup**
```bash
cd frontend
npm install
```

5. **Run Application**

Terminal 1 (Backend):
```bash
cd backend
uvicorn app.main:app --reload
```

Terminal 2 (Frontend):
```bash
cd frontend
npm start
```

6. **Access Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/api/v1/docs

## 📖 API Documentation

### Authentication Endpoints
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user

### Task Endpoints
- `GET /api/v1/tasks` - Get all tasks
- `POST /api/v1/tasks` - Create task
- `GET /api/v1/tasks/{id}` - Get task by ID
- `PUT /api/v1/tasks/{id}` - Update task
- `DELETE /api/v1/tasks/{id}` - Delete task

### User Management
- `DELETE /api/v1/users/{id}` - Delete user (Admin only)

Full API documentation available at `/api/v1/docs` when running the backend.

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- Input validation with Pydantic
- SQL injection protection
- CORS configuration
- Environment-based secrets

## 🧪 Testing

Create test data:
```bash
cd backend
python create_test_data.py
```

Test accounts:
- Admin: `admin / admin123`
- User: `user / user123`

## 📚 Documentation

- [API Documentation](API_DOCUMENTATION.md) - Complete API reference
- [Project Overview](PROJECT_OVERVIEW.md) - Architecture details
- [Database Schema](database_schema.sql) - SQL schema
- [Postman Collection](postman_collection.json) - API testing

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

Your Name - [GitHub Profile](https://github.com/yourusername)

## 🙏 Acknowledgments

- FastAPI for the amazing web framework
- React team for the frontend library
- PostgreSQL for the robust database

---

⭐ Star this repo if you find it helpful!
