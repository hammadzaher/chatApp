import User from "../model/user.model.js";
import Message from '../model/message.model.js';
import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId, io } from "../lib/socket.js";

export const getUserForSidebar = async (req, res) => {
    try {
        const loggedInUserId = req.user._id;
        const filterUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");
        res.status(200).json(filterUsers);
    } catch (error) {
        console.log("Error in getUserForSidebar", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getMessage = async (req, res) => {
    try {
        const { id: userToChatId } = req.params;
        const myId = req.user._id;

        const messages = await Message.find({
            $or: [
                { senderId: myId, reciverId: userToChatId },
                { senderId: userToChatId, reciverId: myId }
            ]
        })
            .populate("senderId", "fullName profilePic") // ✅ Populate sender info
            .sort({ createdAt: 1 }); // ✅ Optional: sort by time

        res.status(200).json(messages);
    } catch (error) {
        console.log("Error in getMessage controller:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const sendMessage = async (req, res) => {
    try {
        const { text, image } = req.body;
        const { id: reciverId } = req.params;
        const senderId = req.user._id;

        let imageUrl;
        if (image) {
            const uploadRespnonse = await cloudinary.uploader.upload(image);
            imageUrl = uploadRespnonse.secure_url;
        }

        const newMessage = new Message({
            senderId,
            reciverId,
            text,
            image: imageUrl
        });

        await newMessage.save();


        const recieverSocketId = getReceiverSocketId(reciverId);
        if (recieverSocketId) {
            io.to(recieverSocketId).emit("newMessage", newMessage)
        }









        // ✅ Also populate sender for socket or instant return
        await newMessage.populate("senderId", "fullName profilePic");

        res.status(201).json(newMessage);
    } catch (error) {
        console.log("Error in sendMessage controller:", error.message);
        res.status(500).json({ message: "Internal server error" });
    }
};
