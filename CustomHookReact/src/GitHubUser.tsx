import { useGitHubUser } from "./useGitHubUser";

type GitHubUserProps = {
    username: string;
};

export function GitHubUser ({username}:GitHubUserProps) {
    const { user, loading, error, fetchUser } = useGitHubUser(username);
    if (loading) {
    return <p>Caricamento...</p>;
    }

    if (error) {
    return <p>{error}</p>;
    }

    if (!user) {
    return <p>Nessun utente disponibile.</p>;
    }
    return (
    <>
        <h1>{user.name}</h1>
        <p>{user.login}</p>
        <img src={user.avatar_url} alt="Avatar GitHub" />
        <button onClick={fetchUser}>
            Ricarica utente
        </button>
    </>
);
};