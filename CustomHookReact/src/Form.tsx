import { UseForm } from "./UseForm";

export function Form () {
    const {values, handleChange} = UseForm();

    return (
        <form>
            <h1>Username</h1>
            <input 
                type="text"
                name="username"
                value={values.username}
                onChange={handleChange}    
            />
            <h1>Password</h1>
            <input
                type="password"
                name="password"
                value={values.password}
                onChange={handleChange}
            />
        </form>
    )
}