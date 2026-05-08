"use client";

import { useEffect } from "react";

export default function PlausibleTracker() {
  useEffect(() => {
    import("@plausible-analytics/tracker").then(({ init }) => {
      init({
        domain: "rishabhkumar.dev",
        endpoint: "https://analytics.rishabhkumar.dev/api/event",
      });
    });
  }, []);

  return null;
}
