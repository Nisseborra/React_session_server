



const players= [
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false },
            {username: "Nils", color: "red", ready: false }
        ];

export default function Room(){



return(
<div>
    <h2>Room</h2>


    <table>
        <thead>
        <tr>
            <th>Username</th>
            <th>Color</th>
            <th>Ready</th>
        </tr>
        </thead>


        <tbody>
          
            {Object.values(players).map((players, i) =>(
                <tr key ={i}>
                <td>{players.username}</td>
                <td>{players.color}</td>
                <td>
                    <input type="checkbox" name="ready" id="ready" onClick="return false" />
                </td>
                </tr>
            ))}

        </tbody>
    </table>
    
</div>

)

}