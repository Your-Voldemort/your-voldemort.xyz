"use client";

import { useCallback, useEffect, useState } from "react";
import { createRealtimeClient, type SealedLiveQuery } from "@neon/realtime/client";
import { RealtimeProvider, useLiveQuery } from "@neon/realtime-react";

type CounterRow = { id: number; count: string };
type LiveCounter = { url: string; sealedQuery: SealedLiveQuery<CounterRow> };

async function fetchCounter(): Promise<LiveCounter> {
  const response = await fetch("/api/visitor-counter/live", { cache: "no-store" });
  if (!response.ok) throw new Error("Live counter unavailable");
  return response.json() as Promise<LiveCounter>;
}

function Counter({ sealedQuery }: { sealedQuery: SealedLiveQuery<CounterRow> }) {
  const refreshQuery = useCallback(async () => (await fetchCounter()).sealedQuery, []);
  const { data, status } = useLiveQuery(sealedQuery, { refreshQuery });
  const count = data?.[0]?.count;
  if (status === "error" || count === undefined) return null;
  return <span aria-live="polite"> · {Number(count).toLocaleString()} total visits</span>;
}

export function LiveVisitorCount() {
  const [connection, setConnection] = useState<{
    client: ReturnType<typeof createRealtimeClient>;
    sealedQuery: SealedLiveQuery<CounterRow>;
  } | null>(null);
  useEffect(() => {
    let active = true;
    let client: ReturnType<typeof createRealtimeClient> | undefined;
    void fetchCounter().then((value) => {
      if (!active) return;
      client = createRealtimeClient({ url: value.url });
      setConnection({ client, sealedQuery: value.sealedQuery });
    }).catch(() => {});
    return () => {
      active = false;
      client?.close();
    };
  }, []);
  return connection ? (
    <RealtimeProvider client={connection.client}>
      <Counter sealedQuery={connection.sealedQuery} />
    </RealtimeProvider>
  ) : null;
}
