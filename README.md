# Smart Task Manager

A complete production-ready MERN stack project featuring JWT Authentication, CRUD operations for tasks, and a premium React UI.

## Project Structure
```
c:\Users\Administrator\OneDrive\Desktop\PROJECT12\
├── backend/
│   ├── config/
│   │   └── db.js         # MongoDB connection
│   ├── controllers/      # Route controllers for auth and tasks
│   ├── middleware/       # JWT and error handling
│   ├── models/           # Mongoose schemas
│   ├── routes/           # Express router setup
│   ├── .env              # Environment config
│   ├── package.json
│   └── server.js         # Backend entry point
│
└── frontend/
    ├── src/
    │   ├── components/   # UI components Navbar, TaskForm, TaskList, TaskItem
    │   ├── context/      # React functional context for Auth
    │   ├── pages/        # Dashboard, Login, Register Views
    │   ├── services/     # Axios API service
    │   ├── App.jsx       # Routing implementation
    │   ├── main.jsx      # Vite React root
    │   └── index.css     # Premium UI styling
    └── package.json
```

## Step-by-Step Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Make sure MongoDB is running locally on port 27017, or update the `.env` file with your connection string.
4. Start the backend server:
   ```bash
   node server.js
   ```
   *The server runs on http://localhost:5000*

### 2. Frontend Setup
1. Open a separate terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   *The app usually runs on http://localhost:5173*

## Example API Responses

### Registration / Login Success
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI...",
  "user": {
    "id": "64d0b2f...",
    "name": "Jane Doe",
    "email": "jane@example.com"
  }
}
```

### Fetch all tasks for logged in user
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "64d2...",
      "title": "Buy Groceries",
      "description": "Milk, eggs, bread",
      "completed": false,
      "userId": "64d0b2f...",
      "createdAt": "2024-01-01T12:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z",
      "__v": 0
    }
  ]
}
```

### Error Response Example (Invalid Credentials)
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```
