
const onlineUsers = new Map();

export const initializeSocket = (io) => {
  const broadcastOnlineUsers = () => {
    io.emit("getOnlineUsers", Array.from(onlineUsers.keys()));
  };

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("join", (userId) => {
      if (!userId) return;

      onlineUsers.set(userId.toString(), socket.id);
      socket.userId = userId.toString();

      console.log("User online:", userId);

      broadcastOnlineUsers();
    });

    socket.on("disconnect", () => {
      if (socket.userId) {
        onlineUsers.delete(socket.userId);
        console.log("User offline:", socket.userId);
        broadcastOnlineUsers();
      }
    });
  });

  return onlineUsers;
};
