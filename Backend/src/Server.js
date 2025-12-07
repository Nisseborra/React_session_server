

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




/*
 {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false }
*/





let sessions = {
    "Room 1": {
        id: "Room 1",
        players: [],},

    "Room 2": {
        id: "Room 2",
        players: [],},

    "Room 3": {
        id: "Room 3",
        players: [],},

    "Room 4": {
        id: "Room 4",
        players: [],},

    "Room 5": {
        id: "Room 5",
        players: [],},
        


};





function updateSessions(){
    io.emit("sessions", sessions);
}




io.on("connection", (socket) =>{
    console.log(`user conneted: ${socket.id}`);
    socket.emit("sessions", sessions);
    console.log("session sent")
    console.log(sessions)
    
    
socket.on("join", (p, room )=>{
    console.log("join recavied", room.type);
   
        const player = {
            username: p.username,
            id: socket.id,
            color: p.color ,
            ready: p.ready

        }

        sessions[room].players.push(player);
        console.log("join player session", sessions[room])
        socket.emit("sessions", sessions);
         });
    
    


         socket.on("update_sessions", (data)=>{
               socket.emit("sessions", sessions);
            
        }
        )
    
    
    
    
    
});




