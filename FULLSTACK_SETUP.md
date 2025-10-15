# Task Management System - Full Stack Application

A complete full-stack task management system built with AngularJS frontend, Node.js backend (LoopBack), and PostgreSQL database.

## 🚀 Features

### Frontend (AngularJS)
- **Dashboard**: Overview of projects, tasks, and todos with progress tracking
- **Projects Management**: Create, read, update, delete projects
- **Tasks Management**: Full CRUD operations with project association
- **Todos Management**: Simple todo list with completion tracking
- **Responsive Design**: Mobile-friendly Bootstrap 5 UI
- **Real-time Notifications**: Success/error notifications for user actions

### Backend (Node.js + LoopBack)
- **RESTful API**: Complete CRUD operations for all entities
- **PostgreSQL Integration**: Robust database connectivity
- **API Documentation**: OpenAPI/Swagger documentation
- **Data Validation**: Input validation and error handling
- **Logging**: Comprehensive logging system

### Database (PostgreSQL)
- **Projects Table**: Store project information
- **Tasks Table**: Store tasks with project relationships
- **Todos Table**: Store simple todo items

## 📁 Project Structure

```
task-system-api/
├── src/                          # Backend source code
│   ├── controllers/              # API controllers
│   ├── models/                   # Data models
│   ├── repositories/             # Data repositories
│   ├── datasources/              # Database configuration
│   └── ...
├── public/                       # Frontend files
│   ├── app.js                    # Main AngularJS application
│   ├── services/                 # API service layer
│   ├── controllers/              # AngularJS controllers
│   ├── views/                    # HTML templates
│   ├── css/                      # Custom styles
│   └── directives/               # AngularJS directives
├── dist/                         # Compiled backend code
└── package.json                  # Dependencies and scripts
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v20 or higher)
- PostgreSQL database
- npm or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup
1. Create a PostgreSQL database
2. Update database configuration in `src/datasources/postgres.datasource.ts`
3. Run database migrations:
```bash
npm run migrate
```

### 3. Build and Start the Application
```bash
# Build the backend
npm run build

# Start the application
npm start
```

### 4. Development Mode
For development with auto-reload:
```bash
npm run dev
```

## 🌐 Access Points

- **Frontend Application**: http://localhost:3000
- **API Explorer**: http://localhost:3000/explorer
- **OpenAPI Spec**: http://localhost:3000/openapi.json

## 📊 API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/{id}` - Get project by ID
- `PATCH /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project
- `GET /api/projects/{id}/progress` - Get project progress

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/{id}` - Get task by ID
- `PATCH /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `GET /api/projects/{projectId}/tasks` - Get tasks by project

### Todos
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create new todo
- `PATCH /api/todos/{id}` - Update todo
- `DELETE /api/todos/{id}` - Delete todo

## 🎨 Frontend Features

### Dashboard
- Statistics cards showing project, task, and todo counts
- Progress bars for task and todo completion
- Recent projects and tasks display
- Quick navigation to all sections

### Projects
- Project cards with creation date and description
- Create/edit/delete functionality
- Project detail view with associated tasks
- Progress tracking for each project

### Tasks
- Task management with project association
- Status filtering (pending, in-progress, completed)
- Project-based filtering
- Due date management
- Bulk operations

### Todos
- Simple todo list management
- Completion tracking
- Filter by status (all, completed, pending)
- Progress visualization

## 🔧 Technology Stack

### Frontend
- **AngularJS 1.8.3**: Frontend framework
- **Bootstrap 5.3.0**: CSS framework
- **Font Awesome 6.4.0**: Icons
- **Angular Route**: Client-side routing
- **Angular Resource**: HTTP service

### Backend
- **Node.js**: Runtime environment
- **LoopBack 4**: API framework
- **TypeScript**: Programming language
- **PostgreSQL**: Database
- **OpenAPI**: API documentation

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Concurrently**: Development workflow
- **Source Map Support**: Debugging

## 🚀 Deployment

### Docker
```bash
# Build Docker image
npm run docker:build

# Run Docker container
npm run docker:run
```

### Production
```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🧪 Testing

### Backend Tests
```bash
npm test
```

### API Testing
Use the built-in API Explorer at `/explorer` or import the OpenAPI spec into Postman.

## 📝 Usage Examples

### Creating a Project
1. Navigate to Projects section
2. Click "New Project" button
3. Fill in project name and description
4. Click "Create Project"

### Adding Tasks
1. Go to Projects and select a project
2. Click "Add Task" button
3. Fill in task details
4. Set status and due date
5. Click "Create Task"

### Managing Todos
1. Navigate to Todos section
2. Click "New Todo" button
3. Enter todo title and description
4. Mark as completed if needed
5. Click "Create Todo"

## 🔍 Monitoring and Logging

The application includes comprehensive logging through the existing logger middleware. All API requests, database operations, and errors are logged for monitoring and debugging purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
