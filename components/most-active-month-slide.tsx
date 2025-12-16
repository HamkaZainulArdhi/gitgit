"use client"

export default function MostActiveMonthSlide({
  mostActiveMonth,
}: {
  mostActiveMonth: { name: string; commits: number }
}) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ]

  return (
    <div className="relative h-full flex items-center justify-center overflow-y-auto py-8">
      <div className="relative z-10 text-center space-y-8">
        <div className="animate-in fade-in slide-in-from-top duration-700" style={{ animationFillMode: "both" }}>
          <p className="text-3xl md:text-4xl text-white/80 font-medium">Your most productive month</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {months.map((month, index) => (
            <div
              key={month}
              className={`p-6 rounded-2xl transition-all duration-500 animate-in fade-in zoom-in ${
                month === mostActiveMonth.name
                  ? "bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-2 border-cyan-400 scale-110"
                  : "bg-white/5 border border-white/10"
              }`}
              style={{
                animationDelay: `${index * 50}ms`,
                animationFillMode: "both",
              }}
            >
              <p
                className={`text-2xl font-bold ${month === mostActiveMonth.name ? "bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent" : "text-white/30"}`}
              >
                {month}
              </p>
            </div>
          ))}
        </div>

        <div
          className="animate-in fade-in slide-in-from-bottom duration-700"
          style={{ animationDelay: "800ms", animationFillMode: "both" }}
        >
          <p className="text-2xl text-white/60">with {mostActiveMonth.commits.toLocaleString()} commits</p>
        </div>
      </div>
    </div>
  )
}
