import { useNavigate} from "react-router-dom";
import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import Room from "./Room";


  const socket = io("http://localhost:3000");




export default function Session() {
    const nav = useNavigate();
    const [sessions, setSessions] = useState({})

    


    useEffect(()=> {
        socket.on("sessions", (data) =>{
                console.log("sessions recaived")
                setSessions(data)
            });
        return ()=> socket.off("sessions");
    }, [])

 
   








return(
<div>
    <h2>Session</h2>


    <table>
        <thead>
        <tr>
            <th>Room</th>
            <th>players</th>
            <th></th>
        </tr>
        </thead>


        <tbody>
            {Object.values(sessions).map((room, i) =>(
                <tr key ={i}>
                <td>{room.id}</td>
                <td>{room.players.length}</td>
                <td><button>JOIN</button></td>
                </tr>
            ))}
        </tbody>


    </table>
<label htmlFor="username">Username: </label>
<input type="text" id="username" name="username" placeholder="Enter Username"></input>
<button onClick={() => nav("/room")}>JOIN</button> <br></br>




</div>
    );
}
