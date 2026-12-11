import { useState } from "react";

export function Counter () {
    const [count, setCount] = useState(0);

    return (
        <>
            <h1 style={{color: "blue", backgroundColor: "whitesmoke", fontSize: "50px"}}>{count}</h1>
            <button onClick={() => setCount(count - 1)}>
                 - 
            </button>
            <button onClick={() => setCount(0)}>
                 Reset 
            </button>
            <button onClick={() => setCount(count + 1)}>
                 + 
            </button>
        </>
    )
};