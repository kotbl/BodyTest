"use client";

import { useEffect, useState } from "react";
import { URGENT_THRESHOLD } from "@/constants";
import { formatTime } from "@/utils";

interface TimerProps {
  initialSeconds: number;
  onExpire: () => void;
}

export default function Timer({ initialSeconds, onExpire }: TimerProps) {
  const [seconds, setSeconds] = useState(initialSeconds);

  useEffect(() => {
    if (seconds <= 0) {
      onExpire();
      return;
    }
    const interval = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [seconds, onExpire]);

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const isUrgent = seconds <= URGENT_THRESHOLD && seconds > 0;
  const isExpired = seconds <= 0;

  const timerColor = isExpired
    ? "text-white/50"
    : isUrgent
    ? "text-timer-urgent animate-blink-timer"
    : "text-timer-yellow";

  return (
    <div className="sticky top-0 z-50 bg-header-green py-4 text-center">
      <p className="text-lg font-bold text-white mb-1">
        Успейте открыть пробную неделю
      </p>
      <div className={`text-3xl font-bold tracking-widest transition-colors duration-300 ${timerColor}`}>
        <span className="text-timer-yellow text-lg">+</span>{" "}
        {formatTime(minutes)} : {formatTime(secs)}{" "}
        <span className="text-timer-yellow text-lg">+</span>
      </div>
    </div>
  );
}
