import { UseCounter } from "./UseCounter";

export function Counter () {
    const {count, incrementCount, decrementCount, resetCount} = UseCounter();

    return (
        <div>
            <h1>{count}</h1>
    
            <button onClick={decrementCount}> - </button>
            <button onClick={resetCount}>Reset</button>
            <button onClick={incrementCount}> + </button>
        </div>
    )
};