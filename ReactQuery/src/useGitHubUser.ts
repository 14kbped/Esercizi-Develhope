import { useQuery } from "@tanstack/react-query";

type GithubUserData = {
    login: string,
    name: string | null,
    avatar_url: string,
};

export function useGitHubUser ( username: string | null) {
    const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["githubUser", username],
    queryFn: async () => {
        const response = await fetch(`https://api.github.com/users/${username}`);

        if (!response.ok) {
            throw new Error("Utente GitHub non trovato");
        }

        return response.json() as Promise<GithubUserData>;
    },
    enabled: username !== null,
});
    return {
    user: data ?? null,
    loading: isLoading,
    error,
    fetchUser: refetch,
    };
};