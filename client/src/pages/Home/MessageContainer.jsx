
import React, { useEffect, useState } from "react";
import { IoSend } from "react-icons/io5";

import api from "../../utils/axios";
import User from "../../components/User";
import Message from "../../components/Message";

const MessageContainer = ({ selectedUser, currentUser, socket }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);

  // Fetch existing messages
  useEffect(() => {
    if (!selectedUser?._id) {
      setMessages([]);
      return;
    }

    const fetchMessages = async () => {
      try {
        setLoading(true);

        const response = await api.get(
          `/message/get-messages/${selectedUser._id}`
        );

        const conversation = response.data?.responseData;

        setMessages(conversation?.messages || []);
      } catch (error) {
        console.error("Fetching messages failed:", error);
        setMessages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [selectedUser?._id]);

  // Listen for incoming real-time messages
  useEffect(() => {
    if (!socket || !selectedUser?._id || !currentUser?._id) {
      return;
    }

    const handleNewMessage = (message) => {
      const senderId =
        message.senderId?._id || message.senderId;

      const receiverId =
        message.receiverId?._id || message.receiverId;

      // Only display messages belonging to this conversation
      const belongsToCurrentChat =
        String(senderId) === String(selectedUser._id) &&
        String(receiverId) === String(currentUser._id);

      if (belongsToCurrentChat) {
        setMessages((previous) => {
          const alreadyExists = previous.some(
            (item) => item._id === message._id
          );

          if (alreadyExists) return previous;

          return [...previous, message];
        });
      }
    };

    socket.on("newMessage", handleNewMessage);

    return () => {
      socket.off("newMessage", handleNewMessage);
    };
  }, [socket, selectedUser?._id, currentUser?._id]);

  // Send message
  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!newMessage.trim() || !selectedUser?._id) return;

    try {
      setSending(true);

      const response = await api.post(
        `/message/send/${selectedUser._id}`,
        { message: newMessage.trim() }
      );

      const savedMessage = response.data?.responseData;

      if (savedMessage) {
        setMessages((previous) => {
          const alreadyExists = previous.some(
            (item) => item._id === savedMessage._id
          );

          if (alreadyExists) return previous;

          return [...previous, savedMessage];
        });
      }

      setNewMessage("");
    } catch (error) {
      console.error("Sending message failed:", error);
      alert("Message could not be sent.");
    } finally {
      setSending(false);
    }
  };

  if (!selectedUser) {
    return (
      <div className="h-screen flex-1 flex justify-center items-center">
        <p className="text-lg opacity-60">
          Select a user to start chatting on YapHub.
        </p>
      </div>
    );
  }

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden">

      <div className="shrink-0 px-3 border-b border-white/10">
        <User user={selectedUser} />
      </div>

      <div className="flex-1 min-h-0 w-full overflow-y-auto p-3">
        {loading ? (
          <p className="text-center opacity-60">
            Loading messages...
          </p>
        ) : messages.length === 0 ? (
          <p className="text-center opacity-60">
            No messages yet. Say hello!
          </p>
        ) : (
          messages.map((message) => (
            <Message
              key={message._id}
              message={message}
              currentUserId={currentUser?._id}
            />
          ))
        )}
      </div>

      <form
        onSubmit={handleSendMessage}
        className="w-full flex items-center gap-2 p-3 border-t border-white/10"
      >
        <input
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="input input-primary flex-1 min-w-0"
        />

        <button
          type="submit"
          disabled={sending || !newMessage.trim()}
          className="btn btn-primary btn-square shrink-0"
        >
          <IoSend />
        </button>
      </form>

    </div>
  );
};

export default MessageContainer;
