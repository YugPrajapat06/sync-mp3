import audioService from "../service/audio.service.js";


const audioHandler = (audioNamespace, socket) => {

    socket.on("join-room", (roomId, callback) => {
        
        if (typeof roomId !== "string" || !roomId.trim()) {
            return callback?.({
                message: "Invalid room ID",
                success: false
            });
        }

        if (socket.data.roomId) {
            socket.leave(socket.data.roomId);
        }

        socket.join(roomId);
        socket.data.roomId = roomId;

        const state = audioService.getPlayBackState(roomId);

        socket.emit("audio-state", state);

        callback?.({
            message: "Joined room successfully",
            success: true,
            roomId
        })
    })


    socket.on("play-audio", (position) => {
        const roomId = socket.data.roomId;

        if (!roomId || !Number.isFinite(position) || position < 0) {
            return
        }

        const state = audioService.updatePlayBackState(roomId, {
            isPlaying: true,
            position
        });

        audioNamespace.to(roomId).emit("audio-state", state);
    })

    socket.on("pause-audio", (position) => {
        const roomId = socket.data.roomId;

        if (!roomId || !Number.isFinite(position) || position < 0) {
            return
        }

        const state = audioService.updatePlayBackState(roomId, {
            isPlaying: false,
            position
        });

        audioNamespace.to(roomId).emit("audio-state", state);
    })

    socket.on("seek-audio", (position) => {

        const roomId = socket.data.roomId;

        if (!roomId || !Number.isFinite(position) || position < 0) {
            return;
        }

        const state = audioService.updatePlayBackState(roomId, {
            position
        });

        audioNamespace.to(roomId).emit("audio-state", state);
    });


    socket.on("leave-room", () => {
        const roomId = socket.data.roomId;

        if (!roomId) {
            return;
        }

        socket.leave(roomId);
        delete socket.data.roomId;
    })
}

export default audioHandler;