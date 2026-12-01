import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, "Room name is required"],
    },
    roomId: {
        type: String,
        unique: [true, 'Room Id is must be unique']
    },
    host : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    }
}, { timestamps: true })

const roomModel = mongoose.model("Room", roomSchema)
export default roomModel;