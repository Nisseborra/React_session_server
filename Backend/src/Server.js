

const express = require('express');
const http = require('http');
//const { connect } = require('http2');
//const { disconnect } = require('process');


const {Server} = require('socket.io');




const app = express();
const server = http.createServer(app);


const io =  new Server(server, {
cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
    }
}
);




app.use(express.static('Public'));


server.listen(3000, () =>{
    console.log("server start")
})










let sessions = {
    "room1": {
        id: "Room1",
        players: [
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false }
        ],
        //numplayer: players.length
    },
    "room2": {
        id: "Room2",
        players: [
            {username: "ben", color: "red", ready: false },
            {username: "alice", color: "blue", ready: false }
        ],
        //numplayer: players.length
    }
};






function updateSessions(){
    io.emit("sessions", sessions);
}




io.on("connection", (socket) =>{
    console.log(`user conneted: ${socket.id}`);
    socket.emit("sessions", sessions);
    console.log("session sent")

  

})


