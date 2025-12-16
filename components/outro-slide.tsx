"use client";

import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function OutroSlide({
  username,
  stats,
  user,
}: {
  username: string;
  stats: {
    totalCommits: number;
    longestStreak: number;
    mostActiveDay: { name: string; commits: number };
    mostActiveMonth: { name: string; commits: number };
    starsEarned: number;
    topLanguages: string[];
    commitRank: string;
    calendarData: any[];
  };
  user?: {
    login: string;
    name: string | null;
    avatarUrl: string;
  };
}) {
  const userLogin = user?.login || username;
  const userAvatar = user?.avatarUrl || "/placeholder.svg";
  const powerLevel =
    stats.totalCommits > 500
      ? "Legend"
      : stats.totalCommits > 200
      ? "Pro"
      : stats.totalCommits > 50
      ? "Rising"
      : "Rookie";

  const contributionMap = stats.calendarData.map((day) => {
    const count = day.contributionCount;
    return count;
  });

  return (
    <TooltipProvider>
      <div className="h-full overflow-y-auto bg-gradient-to-br from-[#0d1117] via-[#161b22] to-[#0d1117] safe-area-inset">
        <div className="min-h-full flex flex-col p-6 md:p-8 space-y-5 pb-24">
          <div className="flex items-center gap-4 animate-in fade-in slide-in-from-top duration-700">
            <Image
              src={userAvatar}
              alt={userLogin}
              width={72}
              height={72}
              className="rounded-full ring-4 ring-purple-500/40 shadow-xl"
            />
            <div>
              <h2 className="text-2xl font-bold text-white">{`@${userLogin}`}</h2>
              <p className="text-lg bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold">
                2025 Year in Code
              </p>
            </div>
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 animate-in fade-in slide-in-from-bottom duration-700 delay-100">
            <p className="text-white/60 text-sm mb-3">
              {stats.totalCommits} contributions in 2025
            </p>
            <div className="grid grid-cols-[repeat(53,minmax(0,1fr))] gap-[2px] overflow-x-auto">
              {contributionMap.slice(0, 371).map((count, i) => (
                <div
                  key={i}
                  className={`aspect-square rounded-[1px] min-w-[3px] ${
                    count === 0
                      ? "bg-[#161b22]"
                      : count <= 2
                      ? "bg-[#0e4429]"
                      : count <= 5
                      ? "bg-[#006d32]"
                      : count <= 10
                      ? "bg-[#26a641]"
                      : "bg-[#39d353]"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-bottom duration-700 delay-200">
            {/* Universal Rank - Orange/Brown */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-gradient-to-br from-amber-900/40 to-amber-950/60 border border-amber-700/20 rounded-xl p-4 cursor-help hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-base">👑</span>
                    <p className="text-xs font-medium text-amber-300/70">
                      Universal Rank
                    </p>
                  </div>
                  <p className="text-3xl font-bold text-amber-400">
                    {stats.commitRank}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="text-xs">
                  Your ranking compared to all GitHub users
                </p>
              </TooltipContent>
            </Tooltip>

            {/* Longest Streak - Cyan/Teal */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-gradient-to-br from-cyan-900/40 to-cyan-950/60 border border-cyan-700/20 rounded-xl p-4 cursor-help hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-base">⚡</span>
                    <p className="text-xs font-medium text-cyan-300/70">
                      Longest Streak
                    </p>
                  </div>
                  <p className="text-3xl font-bold text-cyan-400">
                    {stats.longestStreak} days
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="text-xs">
                  Maximum consecutive days with contributions
                </p>
              </TooltipContent>
            </Tooltip>

            {/* Total Commits - Dark Purple/Brown */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-gradient-to-br from-purple-950/60 to-stone-950/80 border border-purple-900/20 rounded-xl p-4 cursor-help hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-base">🏆</span>
                    <p className="text-xs font-medium text-purple-300/70">
                      Total Commits
                    </p>
                  </div>
                  <p className="text-3xl font-bold text-pink-400">
                    {stats.totalCommits}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="text-xs">Total commits made in 2025</p>
              </TooltipContent>
            </Tooltip>

            {/* Most Active Month - Purple */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-gradient-to-br from-purple-900/40 to-purple-950/60 border border-purple-700/20 rounded-xl p-4 cursor-help hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-base">📅</span>
                    <p className="text-xs font-medium text-purple-300/70">
                      Most Active Month
                    </p>
                  </div>
                  <p className="text-3xl font-bold text-purple-400">
                    {stats.mostActiveMonth.name}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="text-xs">The month you contributed the most</p>
              </TooltipContent>
            </Tooltip>

            {/* Most Active Day - Brown */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-gradient-to-br from-orange-950/50 to-stone-950/70 border border-orange-900/20 rounded-xl p-4 cursor-help hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-base">📊</span>
                    <p className="text-xs font-medium text-orange-300/70">
                      Most Active Day
                    </p>
                  </div>
                  <p className="text-3xl font-bold text-orange-400">
                    {stats.mostActiveDay.name}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="text-xs">The day of the week you code the most</p>
              </TooltipContent>
            </Tooltip>

            {/* Total Stars - Dark Blue */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-gradient-to-br from-blue-950/50 to-slate-950/80 border border-blue-900/20 rounded-xl p-4 cursor-help hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-base">⭐</span>
                    <p className="text-xs font-medium text-blue-300/70">
                      Total Stars
                    </p>
                  </div>
                  <p className="text-3xl font-bold text-blue-400">
                    {stats.starsEarned}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="text-xs">
                  Total stars earned across all repositories
                </p>
              </TooltipContent>
            </Tooltip>

            {/* Top Language - Blue */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-gradient-to-br from-blue-900/40 to-blue-950/60 border border-blue-700/20 rounded-xl p-4 cursor-help hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-base">🚀</span>
                    <p className="text-xs font-medium text-blue-300/70">
                      Top Language
                    </p>
                  </div>
                  <p className="text-3xl font-bold text-blue-400">
                    {stats.topLanguages[0] || "N/A"}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="text-xs">Your most used programming language</p>
              </TooltipContent>
            </Tooltip>

            {/* Power Level - Brown/Gold */}
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="bg-gradient-to-br from-yellow-950/50 to-stone-950/70 border border-yellow-900/20 rounded-xl p-4 cursor-help hover:scale-105 transition-transform">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-base">⚔️</span>
                    <p className="text-xs font-medium text-yellow-300/70">
                      Power Level
                    </p>
                  </div>
                  <p className="text-3xl font-bold text-yellow-400">
                    {powerLevel}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="text-xs">
                  {
                    "Rookie (<50), Rising (50-200), Pro (200-500), Legend (500+)"
                  }
                </p>
              </TooltipContent>
            </Tooltip>
          </div>

          <div className="text-center pt-2 animate-in fade-in slide-in-from-bottom duration-700 delay-300">
            <Button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: `${user.login}'s Git Wrapped 2025`,
                    text: "Check out my GitHub stats!",
                    url: window.location.href,
                  });
                }
              }}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-8 py-5 rounded-full text-sm shadow-lg hover:scale-105 transition-transform"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share Your Wrapped
            </Button>
          </div>

          {/* Footer */}
          <p className="text-center text-white/30 text-xs pb-2">
            git-wrapped.com
          </p>
        </div>
      </div>
    </TooltipProvider>
  );
}
