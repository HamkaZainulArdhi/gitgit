"use client"

export default function TopLanguagesSlide({ topLanguages }: { topLanguages: string[] }) {
  const languageColors = ["from-pink-400 to-rose-500", "from-purple-400 to-violet-500", "from-blue-400 to-indigo-500"]

  return (
    <div className="relative h-full flex items-center justify-center">
      <div className="relative z-10 text-center space-y-16 w-full">
        <div className="animate-in fade-in slide-in-from-top duration-700" style={{ animationFillMode: "both" }}>
          <p className="text-3xl md:text-4xl text-white/80 font-medium">Your top languages</p>
        </div>

        <div className="space-y-8 max-w-2xl mx-auto">
          {topLanguages.slice(0, 3).map((lang, index) => (
            <div
              key={lang}
              className="animate-in fade-in slide-in-from-right duration-700"
              style={{
                animationDelay: `${300 + index * 200}ms`,
                animationFillMode: "both",
              }}
            >
              <div className="relative group">
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${languageColors[index]} opacity-20 rounded-3xl blur-xl group-hover:opacity-30 transition-opacity`}
                />
                <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl text-white/50 font-bold">#{index + 1}</span>
                    <h3
                      className={`text-5xl md:text-7xl font-black bg-gradient-to-r ${languageColors[index]} bg-clip-text text-transparent`}
                    >
                      {lang}
                    </h3>
                    <div className="w-12" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
