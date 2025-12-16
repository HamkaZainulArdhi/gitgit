"use client"

import { useEffect, useState } from "react"

export default function StarsSlide({ starsEarned }: { starsEarned: number }) {
  const [stars, setStars] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([])

  useEffect(() => {
    const starArray = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }))
    setStars(starArray)
  }, [])

  return (
    <div className="relative h-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-pulse"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center space-y-12">
        <div className="animate-in fade-in slide-in-from-top duration-700" style={{ animationFillMode: "both" }}>
          <p className="text-3xl md:text-4xl text-white/80 font-medium">You earned</p>
        </div>

        <div
          className="animate-in fade-in zoom-in duration-1000"
          style={{ animationDelay: "300ms", animationFillMode: "both" }}
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full blur-3xl opacity-50 animate-pulse" />
            <div className="relative flex items-center justify-center gap-4">
              <span className="text-[100px] md:text-[120px]">⭐</span>
              <h2 className="text-[120px] md:text-[180px] font-black leading-none bg-gradient-to-br from-yellow-400 via-orange-400 to-orange-600 bg-clip-text text-transparent">
                {starsEarned.toLocaleString()}
              </h2>
            </div>
          </div>
        </div>

        <div
          className="animate-in fade-in slide-in-from-bottom duration-700"
          style={{ animationDelay: "600ms", animationFillMode: "both" }}
        >
          <p className="text-3xl md:text-4xl text-white/80 font-medium">stars this year</p>
        </div>
      </div>
    </div>
  )
}
