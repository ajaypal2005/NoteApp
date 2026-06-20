# 📝 Note App

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20App-brightgreen?style=for-the-badge&logo=vercel)](https://note-app-ajaypal.vercel.app)
&nbsp;
[![Backend](https://img.shields.io/badge/Backend-Render-blue?style=for-the-badge&logo=render)](https://noteapp-backend.onrender.com)

A full-stack Note Taking Application built using React.js, Node.js, Express.js, and MongoDB. This application allows users to create and manage notes with data stored securely in a MongoDB database.


## 🚀 Features

- Add new notes
- View saved notes
- Responsive user interface
- MongoDB database integration
- REST API communication
- Full CRUD operations (Create, Read, Update, Delete)

## 🛠️ Tech Stack

### Frontend
- React.js
- CSS

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

## 📂 Project Structure

```
NoteApp/
│
├── client/          # React Frontend
├── server/          # Node.js & Express Backend
├── models/          # MongoDB Models
├── routes/          # API Routes
└── README.md
```

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/ajaypal2005/NoteApp.git
cd NoteApp
```

### Install Dependencies

Frontend:

```bash
cd client
npm install
npm run dev
```

Backend:

```bash
cd server
npm install
npm start
```

### Environment Variables

Create a `.env` file inside the server folder:

```env
ATLAS_URL=your_mongodb_connection_string
PORT=5000
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|----------|----------|----------|
| GET | /notes | Get all notes |
| POST | /notes | Create a note |
| PUT | /notes/:id | Update a note |
| DELETE | /notes/:id | Delete a note |

## 📸 Screenshot

Add your application screenshot here.

## 🌐 Deployment

This app is deployed using a split architecture:

| Service | Platform | URL |
|---------|----------|-----|
| Frontend (React + Vite) | [Vercel](https://vercel.com) | https://note-app-ajaypal.vercel.app |
| Backend (Express API) | [Render](https://render.com) | https://noteapp-backend.onrender.com |
| Database | MongoDB Atlas | Cloud-hosted |

### Environment Variables

**Vercel (Frontend):**
```env
VITE_API_URL=https://your-render-url.onrender.com/api/notes
```

**Render (Backend):**
```env
ATLAS_URL=your_mongodb_atlas_connection_string
FRONTEND_URL=https://your-app.vercel.app
```

## 🎯 Learning Outcomes


Through this project, I gained hands-on experience with:

- React Component Development
- State Management
- REST API Development
- Express.js Routing
- MongoDB Database Operations
- Full-Stack MERN Development

## 👨‍💻 Author

**Ajay Pal**

GitHub: https://github.com/ajaypal2005

## 📜 License

This project is open-source and available under the MIT License.