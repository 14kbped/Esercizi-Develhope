import { useState, useEffect } from "react";

type GithubUserProps = {
    username: string
};
type GithubUserData = {
    login: string,
    name: string | null,
    avatar_url: string,
};
export function GithubUser ({username} : GithubUserProps) {
    const [user, setUser] = useState<GithubUserData | null>(null);
    
    async function fetchUser() {
        const response = await fetch(`https://api.github.com/users/${username}`);

        const data = await response.json();

        setUser(data);
    };
    useEffect(() => {
        fetchUser();
    }, [username]);

    if (!user) {
    return <p>Caricamento...</p>;
    };

    return (
        <>
        <h1>{user.name}</h1>
        <p>{user.login}</p>
        <img src={user.avatar_url} alt="Avatar GitHub" />
        </>
    )
};