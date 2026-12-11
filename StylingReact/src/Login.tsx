import { useState } from "react";

export function Login () {
    const [password, setPassword] = useState("");

    return (
        <>
            <h1>Password</h1>
            <input 
                type="password"
                placeholder="Inserisci la tua password"
                onChange={(e) => setPassword(e.target.value)}
            />
            <button
            style={{ backgroundColor: password.length < 8 ? "red" : "green"}}
            >
                Login
            </button>
        </>
    )
};