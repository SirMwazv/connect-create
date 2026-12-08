import { useCallback, useEffect, useState } from "react";

export async function api(path, options = {}) {
  const response = await fetch(path, {
    headers: options.body ? { "content-type": "application/json" } : undefined,
    ...options,
  });
  const payload = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(payload?.error || `Request failed (${response.status})`);
  }
  return payload;
}

export function useApi(path) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let alive = true;
    if (!path) return undefined;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    api(path)
      .then((data) => {
        if (alive) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (alive) setState({ data: null, loading: false, error: error.message });
      });
    return () => {
      alive = false;
    };
  }, [path, nonce]);

  const reload = useCallback(() => setNonce((n) => n + 1), []);
  return { ...state, reload };
}

export function usePersona() {
  const [persona, setPersona] = useState(
    () => localStorage.getItem("cc_persona") || "brand"
  );
  const update = useCallback((next) => {
    setPersona(next);
    localStorage.setItem("cc_persona", next);
  }, []);
  return [persona, update];
}
