"use client"

import { useEffect, useState } from "react"

export default function TotalCommitsSlide({ totalCommits }: { totalCommits: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const duration = 2000
    const steps = 60
    const increment = totalCommits / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= totalCommits) {
        setCount(totalCommits)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [totalCommits])

  return (
    <div className="relative h-full flex items-center justify-center">
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute w-64 h-64 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="relative z-10 text-center space-y-12">
        <div className="animate-in fade-in slide-in-from-top duration-700" style={{ animationFillMode: "both" }}>
          <p className="text-3xl md:text-4xl text-white/80 font-medium">You made</p>
        </div>

        <div
          className="animate-in fade-in zoom-in duration-1000"
          style={{ animationDelay: "300ms", animationFillMode: "both" }}
        >
          <h2 className="text-[120px] md:text-[180px] font-black leading-none bg-gradient-to-br from-blue-400 via-purple-400 to-purple-600 bg-clip-text text-transparent">
            {count.toLocaleString()}
          </h2>
        </div>

        <div
          className="animate-in fade-in slide-in-from-bottom duration-700"
          style={{ animationDelay: "600ms", animationFillMode: "both" }}
        >
          <p className="text-3xl md:text-4xl text-white/80 font-medium">commits in 2025</p>
        </div>
      </div>
    </div>
  )
}
