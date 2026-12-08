import { useCurrentLocation } from "./useCurrentLocation";

export function CurrentLocation() {
    const { position, loading, error, getCurrentLocation } = useCurrentLocation();

    return (
        <div>
            <button onClick={getCurrentLocation}>
                Ottieni posizione
            </button>
            {loading && <p>Recupero posizione...</p>}
            {error && <p>Errore: {error}</p>}
            {position && (
                <div>
                    <p>Latitudine: {position.coords.latitude}</p>
                    <p>Longitudine: {position.coords.longitude}</p>
                </div>
                )}
        </div>
    );
}