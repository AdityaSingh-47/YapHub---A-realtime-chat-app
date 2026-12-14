
import React from "react";

const Message = ({ message, currentUserId }) => {
  if (!message) return null;

  const senderId =
    typeof message.senderId === "object"
      ? message.senderId?._id
      : message.senderId;

  const isOwnMessage = senderId === currentUserId;

  return (
    <div className={`chat ${isOwnMessage ? "chat-end" : "chat-start"}`}>
      <div className="chat-bubble">
        {message.message}
      </div>

      <div className="chat-footer opacity-50 text-xs">
        {isOwnMessage ? "You" : "Received"}
      </div>
    </div>
  );
};

export default Message;
