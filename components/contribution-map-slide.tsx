"use client"

import { useEffect, useState } from "react"

interface ContributionDay {
  contributionCount: number
  date: string
  weekday: number
}

export default function ContributionMapSlide({ calendarData }: { calendarData: ContributionDay[] }) {
  const [visibleCells, setVisibleCells] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleCells((prev) => {
        if (prev < calendarData.length) {
          return prev + 15
        }
        clearInterval(timer)
        return prev
      })
    }, 15)

    return () => clearInterval(timer)
  }, [calendarData.length])

  const getColor = (count: number) => {
    if (count === 0) return "bg-white/5"
    if (count < 3) return "bg-green-900/80"
    if (count < 6) return "bg-green-700"
    if (count < 9) return "bg-green-500"
    return "bg-green-400"
  }

  const weeks: ContributionDay[][] = []
  for (let i = 0; i < calendarData.length; i += 7) {
    weeks.push(calendarData.slice(i, i + 7))
  }

  return (
    <div className="relative h-full flex items-center justify-center py-8">
      <div className="text-center space-y-8 w-full animate-in fade-in duration-700">
        <div className="space-y-4">
          <p className="text-4xl md:text-5xl font-bold text-white">Your Contribution Map</p>
          <p className="text-xl text-white/60">2025 at a glance</p>
        </div>

        <div className="flex justify-center overflow-x-auto px-4">
          <div className="inline-flex gap-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            {weeks.slice(0, 53).map((week, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-1">
                {week.map((day, dayIndex) => {
                  const cellIndex = weekIndex * 7 + dayIndex
                  return (
                    <div
                      key={`${weekIndex}-${dayIndex}`}
                      className={`w-4 h-4 rounded-sm transition-all duration-300 ${
                        cellIndex < visibleCells ? getColor(day.contributionCount) : "bg-white/5 opacity-20"
                      }`}
                      title={`${day.date}: ${day.contributionCount} contributions`}
                    />
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-2 items-center text-sm text-white/50">
          <span>Less</span>
          <div className="flex gap-1">
            <div className="w-3 h-3 bg-white/5 rounded-sm" />
            <div className="w-3 h-3 bg-green-900/80 rounded-sm" />
            <div className="w-3 h-3 bg-green-700 rounded-sm" />
            <div className="w-3 h-3 bg-green-500 rounded-sm" />
            <div className="w-3 h-3 bg-green-400 rounded-sm" />
          </div>
          <span>More</span>
        </div>
      </div>
    </div>
  )
}
