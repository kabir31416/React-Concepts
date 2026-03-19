import { useState } from "react"

export default function Counter () {

    const [count, setCount] = useState(0);

    const [ball, setBall] = useState(0);

    const handleAdd = (num) => {
        const newCount = count + num;
        setCount(newCount);
    }

    const handelBall = (balls) => {
        const newBall = ball + balls
        setBall(newBall);
    }

    const counterStyle = {
        border : '2px solid red'
    }
 
    return (
        <>
        <div style={counterStyle}>
            <h1>Runs: {count}</h1>
            <button onClick={() => handleAdd(1)}>Single</button>
            <button onClick={() => handleAdd(2)}>2 run</button>
            <button onClick={() => handleAdd(3)}>3 run</button>
            <button onClick={() => handleAdd(4)}>4 run</button>
            <button onClick={() => handleAdd(6)}>6 run</button>
        </div>

        <div style={counterStyle}>
            <h1>Balls: {ball}</h1>
            {
                ball === 6 ? <h2>Over Completed</h2> : null
            }
            <button onClick={() => handelBall(1)}>Right</button>
            <button onClick={() => { handelBall(0); handleAdd(1)}}>Wide</button>
            <button onClick={() => { handelBall(0); handleAdd(1)}}>No</button>
            
        </div>


        </>
        
        
    )
}