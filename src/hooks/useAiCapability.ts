import { useEffect, useState } from 'react';

let cachedAiEnabled: boolean | null = null;
let inflightCheck: Promise<boolean> | null = null;

async function fetchAiCapability(): Promise<boolean> {
  if (cachedAiEnabled !== null) return cachedAiEnabled;
  if (!inflightCheck) {
    inflightCheck = fetch('/api/capabilities')
      .then((res) => (res.ok ? res.json() : { aiEnabled: false }))
      .then((data: { aiEnabled?: boolean }) => {
        cachedAiEnabled = Boolean(data?.aiEnabled);
        return cachedAiEnabled;
      })
      .catch(() => {
        cachedAiEnabled = false;
        return false;
      })
      .finally(() => {
        inflightCheck = null;
      });
  }
  return inflightCheck;
}

export function useAiCapability(): boolean {
  const [aiEnabled, setAiEnabled] = useState<boolean>(cachedAiEnabled ?? false);

  useEffect(() => {
    let active = true;
    void fetchAiCapability().then((enabled) => {
      if (active) setAiEnabled(enabled);
    });
    return () => {
      active = false;
    };
  }, []);

  return aiEnabled;
}
