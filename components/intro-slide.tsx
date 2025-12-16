"use client"

export default function IntroSlide({ username }: { username: string }) {
  return (
    <div className="relative h-full flex items-center justify-center overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Stacked 2025 with Gradient Colors */}
      <div className="relative z-10 flex flex-col items-center gap-0">
        {[
          "from-purple-400 to-purple-500",
          "from-pink-400 to-pink-500",
          "from-blue-400 to-cyan-500",
          "from-green-400 to-emerald-500",
          "from-yellow-400 to-orange-500",
          "from-cyan-400 to-teal-500",
        ].map((gradient, index) => (
          <div
            key={index}
            className="animate-in fade-in slide-in-from-bottom duration-700"
            style={{
              animationDelay: `${index * 100}ms`,
              animationFillMode: "both",
            }}
          >
            <h1
              className={`text-[120px] md:text-[180px] lg:text-[220px] font-black leading-none tracking-tighter bg-gradient-to-br ${gradient} bg-clip-text text-transparent`}
              style={{
                textShadow: "0 0 40px rgba(255,255,255,0.1)",
              }}
            >
              2025
            </h1>
          </div>
        ))}
      </div>

      {/* Username Badge - Bottom */}
      <div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 animate-in fade-in slide-in-from-bottom duration-1000"
        style={{ animationDelay: "800ms", animationFillMode: "both" }}
      >
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3">
          <p className="text-white text-xl font-semibold">@{username}</p>
        </div>
      </div>
    </div>
  )
}
