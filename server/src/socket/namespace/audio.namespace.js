import audioHandler from "../handler/audio.handler.js";


const initializeAudioNamespace = (io) => {

    const audioNamespace = io.of("/audio");

    audioNamespace.on("connection", (socket) => {
        console.log("User connected : ", socket.id);

        audioHandler(audioNamespace, socket);

        socket.on("disconnect", ()=> {
            console.log("User disconnected : ", socket.id);
            
        })
        
    })
}

export default initializeAudioNamespace;