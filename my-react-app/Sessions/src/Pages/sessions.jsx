import {useNavigate} from "react-router-dom";
import { useEffect } from "react";

export default function Session() {
    const nav = useNavigate();

    const socket = io("http://localhost:3000");
    useEffect(()=> {
        socket.on("sessions", (data) =>{
                console.log("recived data", sessions["room1"].players[1])
                const row1_room = document.getElementById("row1_room" );
                const row1_players = document.getElementById("row1_players");

                const row2_room = document.getElementById("row2_room" );
                const row2_players = document.getElementById("row2_players");
                
                     row1_room.innerHTML = sessions["room1"].id;
                    row1_players.innerHTML =sessions["room1"].players.length

             
                     row2_room.innerHTML = sessions["room2"].id;
                     row2_players.innerHTML =sessions["room2"].players.length


        }
    )



    })




return(
<div>
    <h2>Session</h2>

    <table>
        <tr>
            <th>Room</th>
            <th>players</th>
            <th>JOIN</th>
        </tr>
        <tr>
            <td id="row1_room" ></td>
            <td id ="row1_players"></td>
            <td> <button id="b1"> JOIN </button></td>
        </tr>

        <tr>
            <td id="row2_room" ></td>
            <td id ="row2_players"></td>
            <td> <button id="b1"> JOIN</button></td>
        </tr>
    </table>
</div>
    )
}