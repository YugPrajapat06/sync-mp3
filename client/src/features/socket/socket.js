import { io } from 'socket.io-client';

const socket = io("http://localhost:3000/audio", {
    autoConnect: false
});

export default socket;