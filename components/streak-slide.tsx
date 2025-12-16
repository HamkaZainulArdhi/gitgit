"use client"

import { useEffect, useState } from "react"

export default function StreakSlide({ longestStreak }: { longestStreak: number }) {
  const [flames, setFlames] = useState<number[]>([])

  useEffect(() => {
    const flameArray = Array.from({ length: 20 }, (_, i) => i)
    setFlames(flameArray)
  }, [])

  return (
    <div className="relative h-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        {flames.map((i) => (
          <div
            key={i}
            className="absolute w-4 h-4 bg-orange-500 rounded-full blur-sm opacity-40 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center space-y-12">
        <div className="animate-in fade-in slide-in-from-top duration-700" style={{ animationFillMode: "both" }}>
          <p className="text-3xl md:text-4xl text-white/80 font-medium">Your longest streak</p>
        </div>

        <div
          className="animate-in fade-in zoom-in duration-1000"
          style={{ animationDelay: "300ms", animationFillMode: "both" }}
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 rounded-full blur-3xl opacity-50 animate-pulse" />
            <h2 className="relative text-[140px] md:text-[200px] font-black leading-none bg-gradient-to-br from-orange-400 via-red-400 to-red-600 bg-clip-text text-transparent">
              {longestStreak}
            </h2>
          </div>
        </div>

        <div
          className="animate-in fade-in slide-in-from-bottom duration-700"
          style={{ animationDelay: "600ms", animationFillMode: "both" }}
        >
          <p className="text-3xl md:text-4xl text-white/80 font-medium">days in a row</p>
        </div>
      </div>
    </div>
  )
}
