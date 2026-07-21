"use client";

import { useEffect, useState } from "react";

const weddingDate = new Date("2027-08-14T15:30:00+02:00").getTime();

function getRemaining(now: number) {
  const diff = Math.max(weddingDate - now, 0);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return [
    { label: "nap", value: days },
    { label: "óra", value: hours },
    { label: "perc", value: minutes },
    { label: "mp", value: seconds },
  ];
}

export default function Countdown() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);

    return () => window.clearInterval(timer);
  }, []);

  const values = getRemaining(now);

  return (
    <div className="countdown-grid" aria-live="polite">
      {values.map((item) => (
        <div className="countdown-cell" key={item.label}>
          <strong suppressHydrationWarning>
            {item.value.toString().padStart(2, "0")}
          </strong>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
