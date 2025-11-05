# Social Media App (MERN Stack)

A full-featured **Social Media Web Application** built using the **MERN stack** —  
MongoDB, Express, React, Node.js, and Socket.io.

This project provides:
- User authentication (register/login)
- Follow/unfollow users
- Posts with like/comment functionality
- Real-time chat via Socket.io
- Image uploads handled with Multer
- Modular architecture (API + Client + Socket servers)

---

## Project Structure

```
social-media-app/
│
├── api/                    → Express backend + MongoDB
│   ├── routes/            → Auth, Users, Posts, Conversations, Messages
│   ├── models/            → Mongoose schemas
│   ├── public/images/     → Image uploads (ignored in Git)
│   └── .env               → Backend environment file
│
├── client/                → React frontend (Create React App)
│   ├── src/               → Components & Pages
│   ├── public/
│   └── .env               → Frontend environment file
│
├── socket/                → Socket.io real-time chat server
│   └── index.js
│
└── README.md
```

---

## 1. Prerequisites

Ensure the following are installed on your system:

| Tool | Version | Notes |
|------|----------|-------|
| [Node.js](https://nodejs.org/) | v16.x (Recommended) | Avoids OpenSSL/webpack issues |
| npm | ≥ 6.x | Comes with Node.js |
| [MongoDB](https://www.mongodb.com/try/download/community) | Any | Must be running locally on port **27017** |

> **Tip:** If you use **Node 18+**, you'll need to add `--openssl-legacy-provider` when running the client.

---

## 2. Environment Variables Setup

You need to create **two `.env` files** manually — one for the backend (`api/`) and one for the frontend (`client/`).

---

### `api/.env`

**Location:**
```
social-media-app/api/.env
```

**Contents:**
```env
MONGO_URL=mongodb://localhost:27017/SocialMediaApp
```

- `MONGO_URL` → connection string to your local MongoDB instance.
- You can change the database name if desired (e.g. `MySocialApp`).

---

### `client/.env`

**Location:**
```
social-media-app/client/.env
```

**Contents:**
```env
REACT_APP_PUBLIC_FOLDER=http://localhost:8800/images/
```

- `REACT_APP_PUBLIC_FOLDER` → tells React where images (user profile pics/posts) are served from.
- This should match your backend API image URL.

> **(No .env file is required for `socket/` by default.)**

---

## 3. Installation & Local Run Commands

You'll need **three terminals** (or VS Code split terminals).

### Terminal 1 — Start the Backend (API)

```bash
cd api
npm install
mkdir -p public/images
npm start
```

**Server will start on:** `http://localhost:8800`

**Expected logs:**
```
Connected to MongoDB
Backend server is running!
```

---

### Terminal 2 — Start the Socket Server

```bash
cd socket
npm install
npm start
```

**Runs on:** `http://localhost:8900`

**Expected logs:**
```
a user connected.
```

---

### Terminal 3 — Start the Frontend (Client)

**If you're using Node 18 or later**, run this once before starting:

**Windows:**
```bash
setx NODE_OPTIONS "--openssl-legacy-provider"
```
(then reopen terminal)

**Mac/Linux:**
```bash
export NODE_OPTIONS=--openssl-legacy-provider
```

Now run:
```bash
cd client
npm install
npm start
```

**App will open automatically at:** `http://localhost:3000`

---

## 4. Uploads Folder (.gitkeep)

The backend stores uploaded images in:
```
api/public/images/
```

This folder is git-ignored, but kept in the repo using a `.gitkeep` file.

**To create it (if not present):**
```bash
cd api/public/images
echo "# keep uploads folder" > .gitkeep
git add .gitkeep
git commit -m "Keep empty uploads folder"
```

---

## 5. Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React (CRA), Material-UI, Axios, React Router |
| **Backend** | Node.js, Express, Mongoose, Multer, Helmet, Morgan |
| **Database** | MongoDB |
| **Real-time** | Socket.io |
| **Styling** | CSS (Modular) |

---

## 6. Available Scripts

| Directory | Command | Description |
|-----------|---------|-------------|
| `api/` | `npm start` | Run Express backend (port 8800) |
| `client/` | `npm start` | Run React app (port 3000) |
| `socket/` | `npm start` | Run Socket.io server (port 8900) |

---

## 7. Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod` or start MongoDB service
- Check if port 27017 is available

### Port Already in Use
- Kill the process using the port or change the port in respective files

### OpenSSL Error (Node 18+)
- Set the environment variable as shown in Terminal 3 instructions

---

## 8. Features

User Registration & Login  
Create, Edit, and Delete Posts  
Like & Comment on Posts  
Follow/Unfollow Users  
Real-time Chat Messaging  
Image Upload (Profile & Posts)  
Responsive Design  

---
