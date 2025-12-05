
const express = require('express');
const http = require('http');
const { connect } = require('http2');
const { disconnect } = require('process');

const socketIO = require('socket.io');


const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
cors: {
    origin: "*",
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
        id: "room1",
        players: [
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false }
        ],
        //numplayer: players.length
    },
    "room2": {
        id: "room2",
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


io.on("connection", socket =>{
    console.log(`user conneted: ${socket.id}`);
    io.emit("sessions", sessions);
    console.log("session sent")
})