import mongoose from 'mongoose'
import moogose from 'mongoose'

const messageSchema = new moogose.Schema(
    {
        senderId: {
            type: moogose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        reciverId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        text: {
            type: String,
        },
        image: {
            type: String,
        },
    },
    { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);

export default Message;