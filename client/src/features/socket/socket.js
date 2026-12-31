import { io } from 'socket.io-client';

const socket = io('/audio', {
    autoConnect: false
});

export default socket;