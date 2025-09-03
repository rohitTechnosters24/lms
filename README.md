# Learning Management System (LMS) - Complete Platform

A comprehensive learning management platform with modern React frontend and robust Node.js backend.

## 📋 Backend Development Requirements

### Required Tech Stack for Backend:
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT tokens with refresh token mechanism
- **File Storage**: Multer for file uploads + AWS S3 or local storage
- **Validation**: express-validator or Joi
- **Security**: bcryptjs, helmet, cors, rate-limiting
- **Documentation**: Swagger/OpenAPI
- **Environment**: dotenv for configuration
- **Logging**: winston or morgan
- **Testing**: Jest + Supertest (optional)

### 🏗️ Complete Backend Prompt for AI:

```
Create a complete Node.js backend API for a Learning Management System with the following specifications:

**CORE REQUIREMENTS:**

1. **Database Schema & Models:**
   - User model (Boss/Admin, Trainer, Student roles)
   - Course model with categories and descriptions
   - Batch model linked to courses and trainers
   - Task/Assignment model with file uploads
   - Test/MCQ model with questions and options
   - Submission model for task submissions
   - TestResult model for test attempts
   - DoubtSession model for live sessions
   - Progress tracking model

2. **Authentication & Authorization:**
   - JWT-based authentication with refresh tokens
   - Role-based access control (RBAC)
   - Password hashing with bcrypt
   - Account verification via email
   - Password reset functionality
   - Session management and logout

3. **API Endpoints Structure:**
   
   **Auth Routes (/api/auth):**
   - POST /register (user registration)
   - POST /login (user login)
   - POST /refresh (refresh JWT token)
   - POST /logout (logout user)
   - POST /forgot-password (password reset request)
   - POST /reset-password (password reset confirmation)
   - GET /verify-email/:token (email verification)

   **User Management (/api/users):**
   - GET / (get all users - Boss only)
   - GET /profile (get current user profile)
   - PUT /profile (update profile)
   - PUT /change-password (change password)
   - GET /:id (get specific user - Boss/Trainer)
   - PUT /:id (update user - Boss only)
   - DELETE /:id (delete user - Boss only)
   - PUT /:id/role (assign role - Boss only)

   **Course Management (/api/courses):**
   - GET / (get all courses)
   - POST / (create course - Boss only)
   - GET /:id (get course details)
   - PUT /:id (update course - Boss only)
   - DELETE /:id (delete course - Boss only)
   - GET /:id/batches (get course batches)

   **Batch Management (/api/batches):**
   - GET / (get all batches)
   - POST / (create batch - Boss only)
   - GET /:id (get batch details)
   - PUT /:id (update batch - Boss/Trainer)
   - DELETE /:id (delete batch - Boss only)
   - POST /:id/assign-trainer (assign trainer - Boss only)
   - GET /:id/students (get batch students)
   - POST /:id/enroll (enroll student - Boss only)

   **Task Management (/api/tasks):**
   - GET / (get tasks based on role)
   - POST / (create task - Trainer only)
   - GET /:id (get task details)
   - PUT /:id (update task - Trainer only)
   - DELETE /:id (delete task - Trainer only)
   - POST /:id/submit (submit task - Student only)
   - PUT /:id/grade (grade submission - Trainer only)

   **Test/MCQ Management (/api/tests):**
   - GET / (get tests based on role)
   - POST / (create test - Boss/Trainer)
   - GET /:id (get test details)
   - PUT /:id (update test - Boss/Trainer)
   - DELETE /:id (delete test - Boss/Trainer)
   - POST /:id/start (start test attempt - Student)
   - POST /:id/submit (submit test - Student)
   - GET /:id/results (get test results)

   **MCQ Management (/api/mcqs):**
   - GET / (get MCQs for test creation)
   - POST / (create MCQ - Boss/Trainer)
   - GET /:id (get MCQ details)
   - PUT /:id (update MCQ - Boss/Trainer)
   - DELETE /:id (delete MCQ - Boss/Trainer)

   **Doubt Sessions (/api/doubt-sessions):**
   - GET / (get sessions based on role)
   - POST / (create session - Trainer only)
   - GET /:id (get session details)
   - PUT /:id (update session - Trainer only)
   - DELETE /:id (delete session - Trainer only)
   - POST /:id/join (join session - Student)

   **Reports & Analytics (/api/reports):**
   - GET /dashboard (dashboard stats based on role)
   - GET /student-progress (student progress - Boss/Trainer)
   - GET /batch-performance (batch analytics - Boss/Trainer)
   - GET /test-analytics (test performance data)

4. **File Upload Handling:**
   - Task submission files (documents, images, code files)
   - Profile picture uploads
   - Course material uploads
   - Assignment attachments
   - File size and type validation
   - Secure file storage with proper naming

5. **Data Validation & Security:**
   - Input validation for all endpoints
   - SQL injection prevention
   - XSS protection
   - Rate limiting for auth endpoints
   - CORS configuration
   - Request logging
   - Error handling middleware

6. **Database Features:**
   - Proper indexing for performance
   - Data relationships with population
   - Soft deletes where appropriate
   - Timestamps for all models
   - Search and filtering capabilities
   - Pagination for large datasets

7. **Specific Business Logic:**
   - Enrollment management
   - Progress tracking calculations
   - Grade calculations and averages
   - Test timer management
   - Batch capacity limits
   - Due date validations
   - Notification triggers

8. **Response Format:**
   All API responses should follow this structure:
   ```json
   {
     "success": true/false,
     "message": "Description of the result",
     "data": {}, // Actual response data
     "errors": null, // Validation errors if any
     "timestamp": "2024-01-15T10:30:00Z"
   }
   ```

9. **Environment Configuration:**
   - MongoDB connection string
   - JWT secrets
   - File upload directory
   - Email service configuration
   - Server port and host
   - Allowed origins for CORS

10. **Additional Features:**
    - Email notifications for key events
    - Background job processing (optional)
    - API documentation with Swagger
    - Comprehensive error logging
    - Performance monitoring hooks
    - Database seeding scripts

**FOLDER STRUCTURE REQUIRED:**
```
backend/
├── src/
│   ├── models/         # Mongoose models
│   ├── routes/         # Express route handlers
│   ├── controllers/    # Business logic
│   ├── middleware/     # Authentication, validation, etc.
│   ├── utils/          # Helper functions
│   ├── config/         # Database and app configuration
│   ├── services/       # External service integrations
│   └── validators/     # Input validation schemas
├── uploads/            # File storage directory
├── tests/              # API tests
├── docs/               # API documentation
├── .env.example        # Environment variables template
├── package.json
└── server.js           # Application entry point
```

Please implement all CRUD operations with proper error handling, validation, and role-based access control. Include comprehensive API documentation and example requests/responses.
```

### 🔗 Frontend-Backend Integration Points:

The frontend expects the following API response structure that matches our Redux slices:

**Authentication Response:**
```json
{
  "success": true,
  "data": {
    "user": { "id": 1, "name": "John Doe", "email": "john@example.com", "role": "student" },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Courses Response:**
```json
{
  "success": true,
  "data": {
    "courses": [...],
    "pagination": { "total": 10, "page": 1, "limit": 10, "totalPages": 1 }
  }
}
```

**MCQs Response (for Tests):**
```json
{
  "success": true,
  "data": {
    "mcqs": [
      {
        "id": 1,
        "question": "What is React?",
        "optionA": "Library",
        "optionB": "Framework", 
        "optionC": "Language",
        "optionD": "Tool",
        "correctAnswer": "A",
        "courseId": 1
      }
    ]
  }
}
```

**File Upload Requirements:**
- Maximum file size: 10MB
- Allowed types: PDF, DOC, DOCX, JPG, PNG, ZIP
- File naming: `userId_taskId_timestamp_originalname`
- Storage path: `/uploads/submissions/` or cloud storage

### 🚀 Quick Start for AI Backend Development

Copy this exact prompt to any AI assistant:

---

**"Create a complete Node.js Express MongoDB backend API for a Learning Management System with JWT authentication, role-based access (Boss/Trainer/Student), file uploads, and all CRUD operations. Include:**

1. **Models**: User, Course, Batch, Task, Test, MCQ, Submission, TestResult, DoubtSession
2. **Authentication**: JWT with refresh tokens, bcrypt password hashing
3. **File handling**: Multer for task submissions and profile pictures  
4. **Security**: Helmet, CORS, rate limiting, input validation
5. **API endpoints**: Full CRUD for all entities with role-based permissions
6. **Response format**: `{success, message, data, errors, timestamp}`
7. **Database**: MongoDB with Mongoose, proper relationships and indexing
8. **Documentation**: Swagger/OpenAPI docs
9. **Features**: User management, course/batch creation, task submissions, MCQ tests, progress tracking, doubt sessions
10. **Folder structure**: Organized MVC pattern with routes, controllers, models, middleware

The frontend expects nested data responses like `response.data.data.courses` for courses list and `response.data.data.user` for user data. Include comprehensive error handling and validation for all endpoints."**

---

### 📡 Required API Endpoints (Frontend Dependencies)

The current frontend implementation expects these specific endpoints:

**Authentication:**
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration  
- `POST /api/auth/logout` - User logout
- `GET /api/auth/verify-token` - Token verification

**Users:**
- `GET /api/users` - Get all users (Boss only)
- `GET /api/users/trainers` - Get all trainers (Boss only)
- `PUT /api/users/:id/role` - Update user role (Boss only)

**Courses:**
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create course (Boss only)
- `PUT /api/courses/:id` - Update course (Boss only)
- `DELETE /api/courses/:id` - Delete course (Boss only)

**Batches:**
- `GET /api/batches` - Get all batches
- `GET /api/courses/:id/batches` - Get batches by course
- `POST /api/batches` - Create batch (Boss only)
- `PUT /api/batches/:id/assign-trainer` - Assign trainer (Boss only)

**Tasks:**
- `GET /api/tasks` - Get tasks (role-based)
- `POST /api/tasks` - Create task (Trainer only)
- `PUT /api/tasks/:id` - Update task (Trainer only)
- `DELETE /api/tasks/:id` - Delete task (Trainer only)
- `POST /api/tasks/:id/submit` - Submit task (Student only)

**Tests & MCQs:**
- `GET /api/tests` - Get all tests
- `POST /api/tests` - Create test (Boss/Trainer)
- `GET /api/mcqs` - Get MCQs for test creation
- `POST /api/mcqs` - Create MCQ (Boss/Trainer)
- `PUT /api/tests/:id` - Update test
- `DELETE /api/tests/:id` - Delete test
- `PUT /api/mcqs/:id` - Update MCQ  
- `DELETE /api/mcqs/:id` - Delete MCQ

**File Upload:**
- `POST /api/upload/profile` - Profile picture upload
- `POST /api/upload/task-submission` - Task file upload

---

## Frontend Features

### 🔐 Authentication & Authorization
- Role-based access control (Boss/Admin, Trainer, Student)
- JWT token authentication
- Protected routes with role validation
- Secure login/register forms with validation

### 👨‍💼 Boss (Admin) Features
- User management (assign roles, manage accounts)
- Course and batch creation/management
- Trainer assignment to batches
- MCQ and test creation
- Comprehensive reporting dashboard
- System overview and analytics

### 👨‍🏫 Trainer Features
- View and manage assigned batches
- Schedule classes and sessions
- Create and upload MCQs
- Generate tests from question bank (30-50 random MCQs from 100+)
- Review student task submissions with ratings and feedback
- Conduct doubt sessions
- Student progress tracking

### 👨‍🎓 Student Features
- View enrolled courses and batches
- Daily schedule and class timetable
- Task submission with links and notes
- View task feedback and ratings
- Take MCQ tests with timer and navigation
- View test results and performance analytics
- Internship status tracking (paid/unpaid with dates)
- Join doubt sessions
- Progress tracking and performance metrics

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **State Management**: Redux Toolkit
- **UI Library**: Material-UI (MUI) v5
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Notifications**: React Toastify
- **Form Handling**: Custom useForm hook with validation
- **Date Handling**: date-fns

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Layout/          # Layout components (Sidebar, Header, etc.)
│   ├── DashboardCards.jsx
│   ├── ScheduleTable.jsx
│   ├── MCQTest.jsx
│   ├── TaskCard.jsx
│   ├── DoubtSessionCard.jsx
│   └── ProtectedRoute.jsx
├── pages/               # Page components
│   ├── Auth/           # Authentication pages
│   ├── Boss/           # Admin dashboard and features
│   ├── Trainer/        # Trainer dashboard and features
│   └── Student/        # Student dashboard and features
├── store/              # Redux store and slices
│   ├── slices/         # Redux slices
│   │   ├── authSlice.js
│   │   ├── courseSlice.js
│   │   ├── taskSlice.js
│   │   ├── testSlice.js
│   │   └── userSlice.js
│   └── index.js        # Store configuration
├── services/           # API service layer
│   ├── api.js          # Axios configuration
│   ├── authApi.js
│   ├── courseApi.js
│   ├── taskApi.js
│   ├── testApi.js
│   └── userApi.js
├── hooks/              # Custom React hooks
│   ├── useAuth.js
│   └── useForm.js
├── utils/              # Utility functions
│   ├── constants.js
│   └── helpers.js
├── theme/              # Material-UI theme configuration
│   └── index.js
├── App.jsx             # Main app component
└── main.jsx            # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Backend API server running (see backend documentation)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd lms-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Copy environment template
   cp env.example .env

   # Update .env with your API configuration
   VITE_API_BASE_URL=http://localhost:9879/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

## Key Components

### Authentication System
- **Login/Register**: Full-featured forms with validation
- **Protected Routes**: Role-based access control
- **Token Management**: Automatic token refresh and storage

### Dashboard Components
- **DashboardCards**: Reusable metric cards with click handlers
- **Role-specific Dashboards**: Customized views for each user role

### Learning Components
- **MCQTest**: Complete test-taking interface with timer and navigation
- **TaskCard**: Task management with submission and review capabilities
- **ScheduleTable**: Interactive schedule management

### UI Components
- **DoubtSessionCard**: Video session management
- **Layout System**: Responsive sidebar navigation
- **Form Components**: Reusable form elements with validation

## State Management

The application uses Redux Toolkit for state management with the following slices:

- **authSlice**: User authentication and session management
- **courseSlice**: Course and batch data
- **taskSlice**: Task assignments and submissions
- **testSlice**: MCQ tests and results
- **userSlice**: User management and profiles

## API Integration

All API calls are handled through service modules using Axios:

- Automatic token injection
- Error handling and user feedback
- Request/response interceptors
- Centralized configuration

## Custom Hooks

### useAuth
Provides authentication state and user information:
```javascript
const { user, isAuthenticated, hasRole, hasAnyRole } = useAuth()
```

### useForm
Form state management with validation:
```javascript
const {
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  handleSubmit,
  reset
} = useForm(initialValues, validationRules)
```

## Responsive Design

The application is fully responsive and works across:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## User Roles & Permissions

### Boss (Admin)
- Full system access
- User and role management
- Course and batch creation
- System analytics and reports

### Trainer
- Assigned batch management
- Student assessment and feedback
- Content creation (MCQs, tests)
- Session scheduling

### Student
- Course enrollment and progress
- Assignment submission
- Test participation
- Performance tracking

## Performance Features

- **Code Splitting**: Automatic route-based splitting
- **Lazy Loading**: Components loaded on demand
- **Optimized Builds**: Production builds with Vite
- **Efficient State Updates**: Redux Toolkit best practices

## Development Guidelines

### Code Organization
- Components are organized by feature and reusability
- Consistent file naming and structure
- Separation of concerns (UI, logic, state)

### Styling
- Material-UI theme system
- Consistent design tokens
- Responsive breakpoints
- Custom component styling

### Error Handling
- Global error boundaries
- API error handling with user feedback
- Form validation with real-time feedback
- Loading states for better UX

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Follow the existing code style and structure
2. Add proper TypeScript types for new components
3. Include comprehensive error handling
4. Test responsive design across devices
5. Update documentation for new features

## License

This project is licensed under the MIT License.




