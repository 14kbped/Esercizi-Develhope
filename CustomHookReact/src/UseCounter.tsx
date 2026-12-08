import { useState } from "react";

export function UseCounter () {
    const[count, setCount] = useState(0);
    function incrementCount () {
        setCount(count + 1)
    };
    function decrementCount () {
        setCount(count - 1)
    };
    function resetCount () {
        setCount(0)
    };

    return {
        count,
        incrementCount,
        decrementCount,
        resetCount
    };
};