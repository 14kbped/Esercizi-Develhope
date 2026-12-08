import { useState, useEffect } from "react";

type GithubUserData = {
    login: string,
    name: string | null,
    avatar_url: string,
};

export function useGitHubUser ( username: string) {
    const [user, setUser] = useState<GithubUserData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    
    async function fetchUser() {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`https://api.github.com/users/${username}`);
            const data = await response.json();
            setUser(data);

            if (!response.ok) {
            throw new Error("Utente GitHub non trovato");
            }}
        catch (err) {
            setError("Impossibile recuperare l'utente GitHub");
            }
        finally {
            setLoading(false);
            }
    };
    useEffect(() => {
        fetchUser();
    }, [username]
    );
    return {
        user,
        loading,
        error,
        fetchUser
    }
};