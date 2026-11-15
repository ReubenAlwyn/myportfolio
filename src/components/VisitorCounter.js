
"use client";

import { useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";

export default function VisitorCounter() {
  const [visits, setVisits] = useState(null);
  const [failed, setFailed] = useState(false);
  const hasCounted = useRef(false);

  useEffect(() => {
    if (hasCounted.current) return;
    hasCounted.current = true;

    async function countVisit() {
      try {
        const response = await fetch("/api/visits", {
          method: "POST",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Counter request failed");
        }

        const data = await response.json();
        setVisits(data.count);
      } catch (error) {
        console.error(error);
        setFailed(true);
      }
    }

    countVisit();
  }, []);

  return (
    <div className="visitor-counter">
      <Eye size={16} strokeWidth={1.5} />

      <span className="visitor-count">
        {visits !== null
          ? visits.toLocaleString("en-IN")
          : failed
          ? "--"
          : "..."}
      </span>

      <span className="visitor-label">VISITS</span>
    </div>
  );
}
