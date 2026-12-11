export function UncontrolledLogin () {
    return (
        <form className="flex flex-col items-center p-6 gap-4 bg-gray-600 rounded-lg w-100" >
            <h1 className="text-2xl font-bold">UncontrolledLogin</h1>

            <h2>Nome utente</h2>
            <input
                type="text"
                placeholder="E-Mail"
            />

            <h2>Password</h2>
            <input
                type="password"
                placeholder="Password"
            />

            <button>Login</button>
        </form>
    )
};