"use client";
import { useState, useCallback } from "react";

export function useFreighter() {
  const [publicKey, setPublicKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const connect = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const f = await import("@stellar/freighter-api");
      const connected = await f.isConnected();
      if (!connected) {
        setError("Freighter not found. Install it at freighter.app");
        return;
      }
      const key = await f.getPublicKey();
      if (!key) {
        setError("Could not read public key. Unlock Freighter and try again.");
        return;
      }
      setPublicKey(key);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Connection failed");
    } finally {
      setLoading(false);
    }
  }, []);

  const disconnect = useCallback(() => { setPublicKey(null); setError(null); }, []);

  const sign = useCallback(async (xdr: string, network: string): Promise<string> => {
    const f = await import("@stellar/freighter-api");
    return f.signTransaction(xdr, { network: network.toUpperCase() });
  }, []);

  return { publicKey, connected: !!publicKey, loading, error, connect, disconnect, sign };
}