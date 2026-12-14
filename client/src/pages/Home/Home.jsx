
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { io } from "socket.io-client";

import UserSidebar from "./UserSidebar";
import MessageContainer from "./MessageContainer";

import {
  getProfileThunk,
  getOtherUsersThunk,
} from "../../store/slice/user/user.thunk";

const SOCKET_URL =
  import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, otherUsers } = useSelector(
    (state) => state.userReducer
  );

  const [selectedUser, setSelectedUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        await dispatch(getProfileThunk()).unwrap();
        await dispatch(getOtherUsersThunk()).unwrap();
      } catch (error) {
        navigate("/login", { replace: true });
      } finally {
        setCheckingSession(false);
      }
    };

    loadData();
  }, [dispatch, navigate]);

  useEffect(() => {
    if (!user?._id) return;

    const socketConnection = io(SOCKET_URL, {
      withCredentials: true,
    });

    socketConnection.on("connect", () => {
      console.log("Socket connected:", socketConnection.id);
      socketConnection.emit("join", user._id);
    });

    socketConnection.on("getOnlineUsers", (users) => {
      setOnlineUsers(users);
    });

    socketConnection.on("connect_error", (error) => {
      console.error("Socket connection error:", error.message);
    });

    setSocket(socketConnection);

    return () => {
      socketConnection.disconnect();
      setSocket(null);
      setOnlineUsers([]);
    };
  }, [user?._id]);

  if (checkingSession) {
    return (
      <div className="h-screen flex justify-center items-center">
        Loading YapHub...
      </div>
    );
  }

  return (
    <div className="flex">
      <UserSidebar
        users={otherUsers}
        currentUser={user}
        selectedUser={selectedUser}
        onSelectUser={setSelectedUser}
        onlineUsers={onlineUsers}
      />

      <MessageContainer
        selectedUser={selectedUser}
        currentUser={user}
        socket={socket}
      />
    </div>
  );
};

export default Home;
