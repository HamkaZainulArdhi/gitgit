"use client"

export default function MostActiveDaySlide({
  mostActiveDay,
}: {
  mostActiveDay: { name: string; commits: number }
}) {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

  return (
    <div className="relative h-full flex items-center justify-center">
      <div className="relative z-10 text-center space-y-12">
        <div className="animate-in fade-in slide-in-from-top duration-700" style={{ animationFillMode: "both" }}>
          <p className="text-3xl md:text-4xl text-white/80 font-medium">You code most on</p>
        </div>

        <div className="space-y-3">
          {days.map((day, index) => (
            <div
              key={day}
              className={`text-5xl md:text-6xl font-bold transition-all duration-500 animate-in fade-in slide-in-from-left ${
                day === mostActiveDay.name
                  ? "scale-125 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent"
                  : "text-white/20"
              }`}
              style={{
                animationDelay: `${index * 100}ms`,
                animationFillMode: "both",
              }}
            >
              {day}
            </div>
          ))}
        </div>

        <div
          className="animate-in fade-in slide-in-from-bottom duration-700"
          style={{ animationDelay: "1000ms", animationFillMode: "both" }}
        >
          <p className="text-2xl text-white/60">with an average of {mostActiveDay.commits} commits per week</p>
        </div>
      </div>
    </div>
  )
}
