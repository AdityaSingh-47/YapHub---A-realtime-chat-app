# 💬 YapHub — Real-Time Chat Application

**YapHub** is a modern, full-stack real-time chat application built using the MERN stack. It allows users to connect, communicate, and exchange messages instantly through a clean and interactive interface.

🔗 **Live Demo:** [YapHub](https://yap-hub-a-realtime-chat-app.vercel.app)

---

## 🚀 Features

- 🔐 **User Authentication** — User registration and login using JWT-based authentication.
- 💬 **Real-Time Messaging** — Send and receive messages instantly using Socket.IO.
- 👥 **User Search** — Search and connect with other registered users.
- 🟢 **Online/Offline Status** — See which users are currently online.
- 💾 **Message Persistence** — Store conversations and messages in MongoDB.
- 👤 **User Profiles** — Display user information and profile avatars.
- 🔒 **Protected Routes** — Restrict access to authenticated users.
- 🚪 **Logout** — Securely log out of your account.
- 📱 **Responsive UI** — Modern interface designed for a smooth chat experience.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Redux Toolkit
- React Router DOM
- Axios
- Socket.IO Client
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JSON Web Tokens (JWT)
- Cookie Parser
- CORS

## 🏗️ Project Structure

```text
YapHub/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   └── utils/
│   ├── package.json
│   └── .env
│
├── server/
│   ├── controllers/
│   ├── db/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── socket/
│   ├── utilities/
│   ├── server.js
│   └── package.json
│
└── .gitignore
```

## ⚙️ Installation & Setup

Follow these steps to run YapHub locally.

### 1. Clone the Repository

```bash
git clone https://github.com/AdityaSingh-47/YapHub---A-realtime-chat-app.git
```

```bash
cd YapHub---A-realtime-chat-app
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGODB_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
node server.js
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api/v1
VITE_SOCKET_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

### 4. Open the Application

Visit:

```text
http://localhost:5173
```

Create an account and start chatting!

## 🔄 How It Works

1. Users register or log in to YapHub.
2. The backend verifies authentication and manages user sessions.
3. Users can search for other registered users.
4. When a user sends a message, the backend stores it in MongoDB.
5. Socket.IO delivers messages instantly to connected recipients.
6. Online user information is shared to display availability.

## 🌐 Deployment

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

## 📸 Screenshots

Add your application screenshots here:

```text
screenshots/
├── login.png
├── signup.png
├── home.png
└── chat.png
```

You can then display them using Markdown:

```markdown
![YapHub Login](screenshots/login.png)
![YapHub Chat](screenshots/chat.png)
```

## 🔮 Future Improvements

- Message timestamps
- Unread message notifications
- Image and file sharing
- Typing indicators
- Message read receipts
- Group conversations
- Enhanced authentication and security

## 👨‍💻 Author

**Aditya Singh Rawat**

- GitHub: [AdityaSingh-47](https://github.com/AdityaSingh-47)
- LinkedIn: [Aditya Singh Rawat](https://www.linkedin.com/in/Aditya-Singh-Rawat/)

---

⭐ If you like this project, consider giving it a star!

**Built with ❤️ using the MERN Stack.**
