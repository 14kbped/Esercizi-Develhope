
import { useState, useEffect } from "react";
import { GithubUser } from "./GithubUser";

type GithubUserData = {
    login: string;
};

export function GithubUsers() {
    const [users, setUsers] = useState<GithubUserData[]>([]);
    const [selectedUsername, setSelectedUsername] = useState<string | null>(null);

    async function fetchUsers() {
        const response = await fetch("https://api.github.com/users");

        const data = await response.json();

        setUsers(data);
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    return (
        <div>
            <h1>Utenti GitHub</h1>

            <ul>
                {users.map((user) => (
                    <li key={user.login}>
                        <button onClick={() => setSelectedUsername(user.login)}>
                            {user.login}
                        </button>
                    </li>
                ))}
            </ul>

            {selectedUsername && (
                <GithubUser username={selectedUsername} />
            )}
        </div>
    );
}