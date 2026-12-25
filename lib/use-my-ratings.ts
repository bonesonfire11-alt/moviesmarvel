"use client";

import { useEffect, useState } from "react";

export type MyRating = { type: string; slug: string; rating: number };
export type ConsensusEntry = { type: string; slug: string; count: number; avg: number };

export type MyRatingsData = {
  mine: MyRating[];
  globalAvg: number;
  globalCount: number;
  consensus: ConsensusEntry[];
  loaded: boolean;
};

export function useMyRatings(): MyRatingsData {
  const [data, setData] = useState<Omit<MyRatingsData, "loaded">>({ mine: [], globalAvg: 0, globalCount: 0, consensus: [] });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/ratings/mine")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d) setData({ mine: d.mine ?? [], globalAvg: d.globalAvg ?? 0, globalCount: d.globalCount ?? 0, consensus: d.consensus ?? [] });
      })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoaded(true); });
    return () => { cancelled = true; };
  }, []);

  return { ...data, loaded };
}
