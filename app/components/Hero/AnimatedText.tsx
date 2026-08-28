"use client";

import { useEffect, useState } from "react";

const words = ["Right People.", "Right Skills.", "Right Time."];

export default function AnimatedCounter() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return <>{words[index]}</>;
}