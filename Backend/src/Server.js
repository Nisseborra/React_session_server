

const express = require('express');
const http = require('http');
//const { connect } = require('http2');
//const { disconnect } = require('process');


const {Server} = require('socket.io');



//SESSIONS OCH ROOM###################################################################################

let x_kordinater = [0, 1, 2,3,4,5,6,7,8,9]
let y_kordinater = [0, 1, 2,3,4,5,6,7,8,9]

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

const colors = ["blue", "red", "green", "yellow", "brown", "white", "black", "purple", "gray", "rainbow"];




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
    
 //######################   
socket.on("join", (p, room )=>{
    console.log("join recavied", room.type);
    
const player ={
        username: "",
        socketid: "",
        color: "",
        ready: false,
        x: 0,
        y: 0,
        health: 100,
        alive: true,
      //  this.image = new Image();
        //this.image.src = 'PixelCharacter.png';
        speed : 100
}
        player.username = p.username;
        player.socketid = socket.id;
        player.color = colors[sessions[room].players.length +1 ];
        player.x = x_kordinater[sessions[room].players.length +1]
        player.y= y_kordinater[sessions[room].players.length +1]

        

        sessions[room].players.push(player);
        console.log("join player session", sessions[room].players)
        socket.emit("sessions", sessions);
         });

    


        socket.on("update_sessions", ( room)=>{
              socket.emit("sessions", sessions);
            
        });


        socket.on("ready", (room) => {
            for ( let i = 0; i < sessions[room].players.length; i++){
      
                    if(socket.id == sessions[room].players[i].socketid){
                        sessions[room].players[i].ready = true;
                        return updateSessions();
   
                    }
    };






        });
        
    
    
    
    
    
});




