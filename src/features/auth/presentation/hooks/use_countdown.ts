import { useEffect, useState } from "react";

export function useCountdown(initialSeconds: number = 0) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  return { secondsLeft, start: setSecondsLeft };
}
