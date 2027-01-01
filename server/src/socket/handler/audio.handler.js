import audioService from "../service/audio.service.js";


const audioHandler = (audioNamespace, socket) => {

    socket.on("join-room", (roomId, callback) => {

        console.log("Join Room Event Received:", roomId);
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

        console.log("Check state in handler : ", state);


        socket.emit("audio-state", state);

        callback?.({
            message: "Joined room successfully",
            success: true,
            roomId
        })
    })

    socket.on("get-listeners", async () => {
        console.log("listeners working ")
        const roomId = socket.data.roomId;
        const sockets = await audioNamespace.in(roomId).fetchSockets();
        const state = audioService.updatePlayBackState(roomId, {
            listeners: sockets.length
        });
        console.log("Socket LEngth : ", sockets.length)

        audioNamespace.to(roomId).emit("audio-state", state);
    })

    socket.on("get-state", () => {
        const roomId = socket.data.roomId;
        if (!roomId) return;
        const state = audioService.getPlayBackState(roomId);
        audioNamespace.to(roomId).emit("audio-state", state);
    })


    socket.on("play-audio", (position) => {
        const roomId = socket.data.roomId;

        if (!roomId || !Number.isFinite(position) || position < 0) {
            return
        }
        const delay = Date.now() + 3000;
        const state = audioService.updatePlayBackState(roomId, {
            isPlaying: true,
            position,
            delay
        });

        audioNamespace.to(roomId).emit("audio-state", state);
        audioNamespace.to(roomId).emit("start", delay)
    })

    socket.on("pause-audio", (position) => {
        const roomId = socket.data.roomId;

        if (!roomId || !Number.isFinite(position) || position < 0) {
            return
        }
        const delay = Date.now() + 3000;
        const state = audioService.updatePlayBackState(roomId, {
            isPlaying: false,
            position,
            delay
        });

        audioNamespace.to(roomId).emit("audio-state", state);
        audioNamespace.to(roomId).emit("stop", delay)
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