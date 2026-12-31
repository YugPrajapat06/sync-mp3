
const rooms = new Map();

const addRoom = (roomId) => {
    rooms.set(roomId, {
        song: null,
        isPlaying: false,
        position: 0,
        updatedAt: Date.now(),
        listeners: null,
        delay: 0
    });
}

const getRoom = (roomId) => {
    console.log("Room id : ", roomId)
    return rooms.get(roomId);
}

const addSong = (roomId, file) => {
    const room = getRoom(roomId);
    console.log("Add song check in service: ",file)
    const now = Date.now();
    if (room) {
        room.song = file,
            room.isPlaying = false,
            room.position = 0,
            room.updatedAt = now
    }

}

const updatePlayBackState = (roomId, updates) => {
    const room = getRoom(roomId);
    if (!room) {
        addRoom(roomId);
        room = getRoom(roomId);
    }
    const now = Date.now();
    if (room) {
        if (room.isPlaying) {
            room.position += (now - room.updatedAt) / 1000;
        }

        room.isPlaying = updates.isPlaying ?? room.isPlaying;
        room.position = updates.position ?? room.position;
        room.updatedAt = now;
        room.listeners = updates.listeners;
        room.delay = updates.delay
    }

    return getPlayBackState(roomId);
}

const getPlayBackState = (roomId) => {
    const room = getRoom(roomId);
    let position = room.position;

    if (room.isPlaying) {
        position += (Date.now() - room.updatedAt) / 1000;
    }

    return {
        song: room.song,
        isPlaying: room.isPlaying,
        position,
        serverTime: Date.now(),
        listeners: room.listeners,
        delay: room.delay
    };
}

export default {
    addRoom,
    getRoom,
    addSong,
    updatePlayBackState,
    getPlayBackState
};