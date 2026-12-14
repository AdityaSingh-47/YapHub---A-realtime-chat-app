
import Message from "../models/message.model.js";
import Conversation from "../models/conversation.model.js";
import { asyncHandler } from "../utilities/asyncHandler.utility.js";
import { errorHandler } from "../utilities/errorHandler.utility.js";

// Send Message
export const sendMessage = asyncHandler(async (req, res, next) => {
  const senderId = req.user._id;
  const receiverId = req.params.receiverId;
  const message = req.body.message;

  if (!senderId || !receiverId || !message?.trim()) {
    return next(new errorHandler("All fields are required", 400));
  }

  // Find existing conversation
  let conversation = await Conversation.findOne({
    participants: { $all: [senderId, receiverId] },
  });

  // Create conversation if it doesn't exist
  if (!conversation) {
    conversation = await Conversation.create({
      participants: [senderId, receiverId],
    });
  }

  // Save message in MongoDB
  const newMessage = await Message.create({
    senderId,
    receiverId,
    message: message.trim(),
  });

  conversation.messages.push(newMessage._id);
  await conversation.save();

  // SOCKET.IO: Send message to receiver instantly
  const io = req.app.get("io");
  const onlineUsers = req.app.get("onlineUsers");

  const receiverSocketId = onlineUsers?.get(receiverId.toString());

  if (io && receiverSocketId) {
    io.to(receiverSocketId).emit("newMessage", newMessage);
    console.log("Real-time message delivered to:", receiverId);
  } else {
    console.log("Receiver is offline:", receiverId);
  }

  // Send response to sender
  res.status(201).json({
    success: true,
    responseData: newMessage,
  });
});

// Get Messages
export const getMessages = asyncHandler(async (req, res, next) => {
  const myId = req.user._id;
  const otherParticipantId = req.params.otherParticipantId;

  if (!myId || !otherParticipantId) {
    return next(new errorHandler("All fields are required", 400));
  }

  const conversation = await Conversation.findOne({
    participants: { $all: [myId, otherParticipantId] },
  }).populate("messages");

  res.status(200).json({
    success: true,
    responseData: conversation,
  });
});
