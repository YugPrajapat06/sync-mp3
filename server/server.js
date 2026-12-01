import app from "./src/app.js";
import http from 'http';
import { Server } from "socket.io";
import connectToDB from "./src/config/mongo.js";
import initializeSocket from "./src/socket/index.js";

const server = http.createServer(app);

connectToDB()

initializeSocket(server)

server.listen(3000, () => {
    console.log("HTTP Server is running on port 3000");
})