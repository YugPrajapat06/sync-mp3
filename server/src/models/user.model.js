import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type : String,
        required : [true, 'users name is required']
    },
    email : {
        type : String,
        required : [true, "users email is required"],
        unique: [true, 'users email must be unique']
    },
    roomId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Room"
    }
})

const userModel = mongoose.model("User", userSchema)

export default userModel