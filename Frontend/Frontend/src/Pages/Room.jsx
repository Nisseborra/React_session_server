
import { useNavigate} from "react-router-dom";
import { useEffect, useState } from "react";

import { useLocation } from "react-router-dom";
import { io } from "socket.io-client";
const socket = io("http://localhost:3000");

const roomet = null;


export default function Room(){
    const location = useLocation();
    const roomkey = location.state;
   
    const[roomData, setRoomdata] = useState({players: []});
    //console.log("roomkey", roomkey)

 
      useEffect(()=> {
            socket.emit("update_sessions")
           socket.on("sessions", (data) =>{
                   
                   console.log("room recaived")
                   setRoomdata(data[roomkey]);

               });
         
       
          
       }, [])
   

    
    



return(
<div>
    <h2>{roomData.id}</h2>
    


    <table>
        <thead>
        <tr>
            <th>Username</th>
            <th>Color</th>
            <th>Ready</th>
        </tr>
        </thead>


        <tbody>
          
            {roomData.players.map((players, i) =>(
                <tr key ={i}>
                <td>{players.username}</td>
                <td>{players.color}</td>
                <td>
                    <input type="checkbox" name="ready" id="ready"  />
                </td>
                </tr>
            ))}

        </tbody>
    </table>
    <button> Ready</button>
</div>

)

}