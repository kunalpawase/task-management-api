# PROJECT OVERVIEW

## Task Management System - Full Stack Application

### Architecture
- **Backend**: FastAPI (Python) - RESTful API
- **Frontend**: React.js - Single Page Application
- **Database**: PostgreSQL - Relational Database
- **Authentication**: JWT with bcrypt password hashing

### Key Features

#### Authentication & Authorization
- User registration with email validation
- Secure login with JWT tokens (30-minute expiration)
- Password hashing using bcrypt
- Role-based access control (User/Admin)

#### Task Management
- Create, Read, Update, Delete tasks
- Task ownership and access control
- Status tracking (pending/completed)
- Timestamp tracking

#### API Design
- RESTful endpoints with versioning (/api/v1/)
- Automatic Swagger documentation
- Proper HTTP status codes
- Comprehensive error handling
- CORS enabled for frontend integration

#### Security
- Environment-based configuration
- SQL injection protection via ORM
- Input validation with Pydantic
- Secure password storage
- Token-based authentication

### Database Schema

**Users Table**
- id (UUID, Primary Key)
- email (Unique, Indexed)
- username (Unique, Indexed)
- hashed_password
- role (user/admin)

**Tasks Table**
- id (UUID, Primary Key)
- title (Required)
- description (Optional)
- status (pending/completed)
- owner_id (Foreign Key → users.id)
- created_at (Timestamp)

**Relationships**
- One User → Many Tasks
- Cascade delete: Deleting user removes all their tasks

### Access Control Rules

**User Role:**
- View own tasks only
- Create tasks
- Update own tasks
- Delete own tasks

**Admin Role:**
- View all tasks
- Create tasks
- Update any task
- Delete any task
- Delete users

### API Endpoints

**Authentication**
- POST /api/v1/auth/register - Register new user
- POST /api/v1/auth/login - Login and get JWT token
- GET /api/v1/auth/me - Get current user info

**Users**
- DELETE /api/v1/users/{id} - Delete user (Admin only)

**Tasks**
- GET /api/v1/tasks - List tasks (filtered by role)
- POST /api/v1/tasks - Create new task
- GET /api/v1/tasks/{id} - Get task details
- PUT /api/v1/tasks/{id} - Update task
- DELETE /api/v1/tasks/{id} - Delete task

### Frontend Pages

1. **Register Page** - New user registration form
2. **Login Page** - User authentication
3. **Dashboard Page** - Task management interface with CRUD operations

### Technology Choices

**Why FastAPI?**
- High performance (async support)
- Automatic API documentation
- Built-in validation with Pydantic
- Modern Python features

**Why PostgreSQL?**
- ACID compliance
- Robust relational data model
- Excellent performance
- Wide adoption

**Why JWT?**
- Stateless authentication
- Scalable (no server-side sessions)
- Cross-domain support
- Industry standard

**Why React?**
- Component-based architecture
- Virtual DOM for performance
- Large ecosystem
- Easy to learn and use

### Scalability Considerations

1. **Stateless API** - Easy horizontal scaling
2. **Connection Pooling** - Efficient database usage
3. **JWT Tokens** - No session storage needed
4. **Indexed Queries** - Fast database lookups
5. **Modular Architecture** - Easy to extend

### Production Readiness

✅ Environment-based configuration
✅ Error handling and logging
✅ Input validation
✅ Security best practices
✅ Clean code structure
✅ API documentation
✅ Database relationships
✅ CORS configuration

### Future Enhancements

- Rate limiting
- Email verification
- Password reset functionality
- Task categories and tags
- Task assignment to other users
- File attachments
- Real-time notifications
- Search and filtering
- Pagination
- API rate limiting
- Caching layer (Redis)
- Background jobs (Celery)
- Comprehensive test suite
