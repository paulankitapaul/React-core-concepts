import { useState } from "react"

export default function Team(){
    const[count,setCount] = useState(11)
    const add=()=>{
        const newCount = count + 1;
        setCount(newCount)
    }
    const remove=()=>{
        const newRemove = count - 1;
        setCount(newRemove)
    }
    const teamStyle = {
        margin:'20px',
        padding:'15px',
        border: '2px solid tomato',
        borderRadius:'10px'
    }
    return(
        <div style={teamStyle}>
            <h3>Players:{count} </h3>
            <button onClick={add}>ADD Players</button>
            <button onClick={remove}>Remove Players</button>

        </div>
    )
}