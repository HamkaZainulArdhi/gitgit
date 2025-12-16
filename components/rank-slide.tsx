"use client"

export default function RankSlide({
  commitRank,
  totalCommits,
}: {
  commitRank: string
  totalCommits: number
}) {
  return (
    <div className="relative h-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="relative z-10 text-center space-y-12">
        <div className="animate-in fade-in slide-in-from-top duration-700" style={{ animationFillMode: "both" }}>
          <div className="flex justify-center mb-8">
            <span className="text-[100px]">👑</span>
          </div>
          <p className="text-3xl md:text-4xl text-white/80 font-medium">You're in the</p>
        </div>

        <div
          className="animate-in fade-in zoom-in duration-1000"
          style={{ animationDelay: "300ms", animationFillMode: "both" }}
        >
          <div className="relative inline-block">
            <h2 className="text-[80px] md:text-[120px] font-black leading-none bg-gradient-to-br from-amber-400 via-yellow-400 to-yellow-600 bg-clip-text text-transparent">
              {commitRank}
            </h2>
          </div>
        </div>

        <div
          className="space-y-4 animate-in fade-in slide-in-from-bottom duration-700"
          style={{ animationDelay: "600ms", animationFillMode: "both" }}
        >
          <p className="text-3xl md:text-4xl text-white/80 font-medium">of GitHub users</p>
          <p className="text-xl text-white/50">({totalCommits.toLocaleString()} contributions)</p>
        </div>
      </div>
    </div>
  )
}
