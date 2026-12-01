import { Server } from "socket.io";
import "dotenv/config"
import dns from "node:dns";
import initializeAudioNamespace from "./namespace/audio.namespace.js";


dns.setServers(["1.1.1.1", "8.8.8.8"]);
const initializeSocket = (server) => {
    

    const io = new Server(server, {
        cors: {
            origin: "http://localhost:5173",
            methods: ["GET", "POST"]
        }
    })

    initializeAudioNamespace(io)

    console.log("Socket.io Initialized");

    return io;
    
}

export default initializeSocket;