import { useEffect, useState } from "react";

const STORAGE_KEY = "jcflow-user-city";

const reverseLookup = async (lat: number, lon: number) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`,
      {
        headers: {
          "User-Agent": "JCFlowCo/1.0 (https://jcflow.co)",
        },
      },
    );

    if (!response.ok) return null;
    const data = await response.json();
    return (
      data?.address?.city ||
      data?.address?.town ||
      data?.address?.village ||
      data?.address?.county ||
      null
    );
  } catch {
    return null;
  }
};

const ipLookup = async () => {
  const token = process.env.NEXT_PUBLIC_IPINFO_TOKEN;
  if (!token) return null;

  try {
    const response = await fetch(`https://ipinfo.io/json?token=${token}`);
    if (!response.ok) return null;
    const data = await response.json();
    return data?.city ?? null;
  } catch {
    return null;
  }
};

export function useCity(defaultCity = "Orange County") {
  const [city, setCity] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const setAndCacheCity = (value: string | null) => {
      if (!isMounted) return;
      if (value) {
        localStorage.setItem(STORAGE_KEY, value);
        setCity(value);
      } else {
        setCity(null);
      }
    };

    const resolveCity = async () => {
      const cached = localStorage.getItem(STORAGE_KEY);
      if (cached) {
        setCity(cached);
        return;
      }

      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const resolved = await reverseLookup(
              position.coords.latitude,
              position.coords.longitude,
            );
            if (resolved) {
              setAndCacheCity(resolved);
              return;
            }
            const ipCity = await ipLookup();
            if (ipCity) {
              setAndCacheCity(ipCity);
            }
          },
          async () => {
            const ipCity = await ipLookup();
            if (ipCity) {
              setAndCacheCity(ipCity);
            }
          },
          {
            enableHighAccuracy: false,
            timeout: 6000,
            maximumAge: 2 * 60 * 60 * 1000,
          },
        );
        return;
      }

      const ipCity = await ipLookup();
      if (ipCity) {
        setAndCacheCity(ipCity);
      }
    };

    resolveCity();

    return () => {
      isMounted = false;
    };
  }, []);

  return city ?? defaultCity;
}
