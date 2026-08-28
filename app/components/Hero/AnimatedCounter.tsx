"use client";

import { useEffect, useState } from "react";

type AnimatedCounterProps = {
  end: number;
  suffix?: string;
  delay?: number;
};

export default function AnimatedCounter({
  end,
  suffix = "",
  delay = 0,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const duration = 2000;
      const incrementTime = 20;
      const totalSteps = duration / incrementTime;
      const increment = end / totalSteps;

      let current = 0;

      const timer = setInterval(() => {
        current += increment;

        if (current >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, incrementTime);

      return () => clearInterval(timer);
    }, delay * 1000);

    return () => clearTimeout(timeout);
  }, [end, delay]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}