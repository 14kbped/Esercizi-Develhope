import { useState } from "react";

export function ToDoList () {
    const [items, setItems] = useState<string[]>([]);
    const [inputValue,setInputValue] = useState("");

    function addToDo () {
        setItems([...items, inputValue]);
        setInputValue("");
    };
    function reset () {
        setItems([]);
    };
    function remove (toDoToRemove: string) {
        setItems(items.filter((item) => item !== toDoToRemove))
    };
    return (
        <div>
            <ul>
                {items.map((item) => (
                    <li key={item}>
                        {item}
                        <button 
                        onClick={() => remove(item)}> X </button>
                    </li>
                ))}
            </ul>
            <input 
             type="text"
             value={inputValue}
             onChange={(e) => setInputValue(e.target.value)} 
            />
            <button onClick={addToDo}>Aggiungi</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
};