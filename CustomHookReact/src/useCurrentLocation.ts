import { useState } from "react";

export function useCurrentLocation() {
const [position, setPosition] = useState<GeolocationPosition | null>(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);

function getCurrentLocation() {
    if (!navigator.geolocation) {
        setError("Geolocalizzazione non supportata dal browser");
        return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
        (position) => {
            setPosition(position);
            setLoading(false);
        },
        (error) => {
            setError(error.message);
            setLoading(false);
        }
    );
}

return {
    position,
    loading,
    error,
    getCurrentLocation
};
};