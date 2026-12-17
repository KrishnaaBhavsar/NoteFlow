# 📝 NoteFlow

NoteFlow is a full-stack notes management application built using the MERN stack. It provides a simple, responsive interface for creating, organizing, searching and managing personal notes.

## 🚀 Project Status

Currently under active development.

## ✨ Features

### Completed
- RESTful API with CRUD operations
- MongoDB database integration
- Responsive user interface
- Dynamic note cards
- Real-time search by title and content
- Loading and error handling
- Empty state handling
- Automatic timestamps
- Client-side routing

### In Progress
- Create notes through the frontend
- View individual notes
- Edit existing notes
- Delete notes with confirmation
- Form validation and final testing

## 🛠️ Tech Stack

| Frontend | Backend | Database & Tools |
|---|---|---|
| React.js | Node.js | MongoDB |
| Bootstrap 5 | Express.js | Mongoose |
| React Router | REST API | Git & GitHub |
| Axios | CORS | Postman |
| Vite | dotenv | VS Code |

## 📁 Project Structure

```text
NoteFlow/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/notes | Retrieve all notes |
| GET | /api/notes/:id | Retrieve a specific note |
| POST | /api/notes | Create a new note |
| PUT | /api/notes/:id | Update an existing note |
| DELETE | /api/notes/:id | Delete a note |

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/KrishnaaBhavsar/NoteFlow.git
cd NoteFlow
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure the MongoDB connection string using the environment variable expected by the backend.

Make sure MongoDB is running locally.

Start the backend:

```bash
node index.js
```

Backend URL: `http://localhost:3000`

### 3. Frontend setup

Open a separate terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:3000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`



## 🧠 Key Learning Outcomes

This project focuses on applying full-stack development concepts through practical implementation.

- REST API development
- MVC-style backend architecture
- Database schema and model design
- Frontend and backend integration
- React state management
- Component composition and reusability
- Props and callback props
- Lifting state up
- Controlled inputs
- Conditional rendering
- API error handling
- Git and version control

## 📌 Development Roadmap

- [x] Backend setup
- [x] MongoDB integration
- [x] CRUD API development
- [x] Frontend setup and routing
- [x] Fetch and display notes
- [x] Search functionality
- [ ] Create Note integration
- [ ] View Note integration
- [ ] Edit Note integration
- [ ] Delete Note integration
- [ ] Final testing and UI improvements

## 👩‍💻 Author

**Krishna Bhavsar**

GitHub: [@KrishnaaBhavsar](https://github.com/KrishnaaBhavsar)

---

Built as part of my hands-on full-stack development journey.