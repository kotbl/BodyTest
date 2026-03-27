"use client";

import { useState } from "react";

export default function AthleteImage() {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="w-full aspect-[3/4] bg-gradient-to-b from-[#363636] to-transparent rounded-2xl flex items-center justify-center">
        <svg viewBox="0 0 120 160" className="w-3/4 h-3/4 opacity-30">
          <circle cx="60" cy="35" r="20" fill="#666" />
          <path d="M30 80 Q60 60 90 80 L85 140 Q60 150 35 140 Z" fill="#666" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden">
      <img
        src="/athlete.png"
        alt="Атлет"
        className="w-full h-auto object-contain object-top"
        onError={() => setImgError(true)}
      />
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-bg-page" />
    </div>
  );
}
