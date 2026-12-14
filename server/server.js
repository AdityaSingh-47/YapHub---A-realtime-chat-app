
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

import { connectDB } from "./db/connection1.db.js";
import cookieParser from "cookie-parser";
import cors from "cors";

import userRoute from "./routes/user.route.js";
import messageRoute from "./routes/message.route.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";
import { initializeSocket } from "./socket/socket.js";

const app = express();
const httpServer = createServer(app);

const corsOptions = {
  origin: process.env.CLIENT_URL,
  credentials: true,
};

app.use(cors(corsOptions));

const io = new Server(httpServer, {
  cors: corsOptions,
});

const onlineUsers = initializeSocket(io);

app.set("io", io);
app.set("onlineUsers", onlineUsers);

app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 5000;

app.get("/test", (req, res) => {
  res.send("YapHub backend is working!");
});

app.use("/api/v1/user", userRoute);
app.use("/api/v1/message", messageRoute);

app.use(errorMiddleware);

const startServer = async () => {
  try {
    await connectDB();

    httpServer.listen(PORT, () => {
      console.log(`Your server listening at port ${PORT}`);
      console.log("Socket.IO is ready!");
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

startServer();
