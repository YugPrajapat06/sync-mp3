import roomModel from "../models/room.model.js";
import crypto from 'crypto';
import audioService from "../socket/service/audio.service.js";
import userModel from "../models/user.model.js";


const createRoom = async (req, res) => {
    const { name } = req.body
    const { userId } = req.user
    try {
        const roomId = crypto.randomBytes(6).toString("hex")

        const room = await roomModel.create({
            name,
            roomId  
        })

        const user = await userModel.findById(userId)


        user.roomId = room._id
        await user.save()

        room.host = user._id
        await room.save()

        audioService.addRoom(roomId);

        return res.status(201).json({
            message: "Room created successfully",
            success: true,
            room
        })

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong while creating the room",
            success: false,
            error: error
        })
    }
}

const getRoom = async (req, res) => {
    const { id } = req.params;

    try {
        const room = await roomModel.findById(id).populate('host')

        if (!room) {
            return res.status(404).json({
                message: `Room is not exist with this Id : ${id}`,
                success: false
            })
        }

        return res.status(200).json({
            message: 'Get the room successfully',
            success: true,
            room
        })

    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong while featching the room",
            success: false,
            error: error
        })
    }
}

const joinRoom = async (req, res) => {
    const { roomId } = req.params;
    const { userId } = req.user;

    try {
        const room = await roomModel.findOne({ roomId }).sort({ createdAt: -1 })

        if (!room) {
            return res.status(404).json({
                message: `Room is not exist with this room Id : ${roomId}`,
                success: false
            })
        }

        const user = await userModel.findById(userId)

        user.roomId = room._id
        await user.save()

        return res.status(200).json({
            message: `Join the room successfully with room Id : ${roomId}`,
            success: true,
            room
        })
    } catch (error) {
        return res.status(500).json({
            message: "Something went wrong while joining the room",
            success: false,
            error: error
        })
    }
}


const addSong = async (req, res) => {
    try {
        const { roomId } = req.params
        const song = req.file

        console.log("Song check in controller : ", song);
        
        audioService.addSong(roomId, song);

        return res.status(200).json({
            message : "Song Added successfully",
            success: true,
            song
        })

    } catch (error) {
        return res.status(500).json({
            message : "Something wrong when add song",
            success: false,
            error : error
        })
    }
}


export default {
    createRoom,
    getRoom,
    joinRoom,
    addSong
}