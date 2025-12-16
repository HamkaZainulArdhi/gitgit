"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  ChevronLeft,
  Volume2,
  VolumeX,
  Home,
  Pause,
  Play,
  Share2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import IntroSlide from "./intro-slide";
import TotalCommitsSlide from "./total-commits-slide";
import StreakSlide from "./streak-slide";
import MostActiveDaySlide from "./most-active-day-slide";
import MostActiveMonthSlide from "./most-active-month-slide";
import TopLanguagesSlide from "./top-languages-slide";
import StarsSlide from "./stars-slide";
import RankSlide from "./rank-slide";
import ContributionMapSlide from "./contribution-map-slide";
import OutroSlide from "./outro-slide";
import MusicPlayer from "./music-player";

interface GitHubStats {
  longestStreak: number;
  totalCommits: number;
  commitRank: string;
  calendarData: any[];
  mostActiveDay: {
    name: string;
    commits: number;
  };
  mostActiveMonth: {
    name: string;
    commits: number;
  };
  starsEarned: number;
  topLanguages: string[];
  user: {
    login: string;
    name: string | null;
    avatarUrl: string;
  };
}

export default function WrappedExperience({ username }: { username: string }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState<GitHubStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const totalSlides = 10;
  const slideDuration = 4000;

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(`/api/github-stats?username=${username}`);
        if (!response.ok) {
          throw new Error("Failed to fetch GitHub stats");
        }
        const data = await response.json();
        setStats(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, [username]);

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      setIsPlaying(false);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  useEffect(() => {
    if (!isPlaying || isLoading || !stats) return;

    const timer = setTimeout(() => {
      nextSlide();
    }, slideDuration);

    return () => clearTimeout(timer);
  }, [currentSlide, isPlaying, isLoading, stats]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setIsPlaying(false);
        nextSlide();
      }
      if (e.key === "ArrowLeft") {
        setIsPlaying(false);
        prevSlide();
      }
      if (e.key === " ") {
        e.preventDefault();
        setIsPlaying(!isPlaying);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, isPlaying]);

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      alert(
        "Link copied to clipboard! Share your GitHub Wrapped 2025 with friends!"
      );
    } catch (err) {
      console.error("Failed to copy:", err);
      alert(`Share this link: ${url}`);
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen bg-gradient-to-br from-[#0d1117] via-[#1a1f2e] to-[#0d1117] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-white text-xl">Loading your wrapped...</p>
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="h-screen bg-gradient-to-br from-[#0d1117] via-[#1a1f2e] to-[#0d1117] flex items-center justify-center p-4">
        <div className="text-center space-y-4">
          <p className="text-red-400 text-xl">
            Error: {error || "No data found"}
          </p>
          <Button onClick={() => router.push("/")} variant="outline">
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const slides = [
    <IntroSlide key="intro" username={username} />,
    <TotalCommitsSlide key="commits" totalCommits={stats.totalCommits} />,
    <StreakSlide key="streak" longestStreak={stats.longestStreak} />,
    <MostActiveDaySlide key="day" mostActiveDay={stats.mostActiveDay} />,
    <MostActiveMonthSlide
      key="month"
      mostActiveMonth={stats.mostActiveMonth}
    />,
    <TopLanguagesSlide key="languages" topLanguages={stats.topLanguages} />,
    <StarsSlide key="stars" starsEarned={stats.starsEarned} />,
    <RankSlide
      key="rank"
      commitRank={stats.commitRank}
      totalCommits={stats.totalCommits}
    />,
    <ContributionMapSlide key="map" calendarData={stats.calendarData} />,
    <OutroSlide
      key="outro"
      username={username}
      stats={stats}
      user={stats.user}
    />,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d1117] via-[#1a1f2e] to-[#0d1117] overflow-hidden relative flex items-center justify-center p-4 md:p-0">
      <MusicPlayer isMuted={isMuted} />

      <Button
        onClick={handleShare}
        className="absolute top-6 left-6 z-30 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold px-4 py-2 rounded-full shadow-lg"
      >
        <Share2 className="w-4 h-4 mr-2" />
        Share
      </Button>

      <Button
        onClick={prevSlide}
        disabled={currentSlide === 0}
        variant="ghost"
        size="icon"
        className="absolute left-4 md:left-[calc(50%-265px)] top-1/2 -translate-y-1/2 z-20 bg-white/5 border border-white/10 text-white hover:bg-white/10 disabled:opacity-20 disabled:pointer-events-none w-12 h-12 rounded-full backdrop-blur-sm transition-all"
      >
        <ChevronLeft className="w-6 h-6" />
      </Button>

      <Button
        onClick={nextSlide}
        disabled={currentSlide === totalSlides - 1}
        variant="ghost"
        size="icon"
        className="absolute right-4 md:right-[calc(50%-265px)] top-1/2 -translate-y-1/2 z-20 bg-white/5 border border-white/10 text-white hover:bg-white/10 disabled:opacity-20 disabled:pointer-events-none w-12 h-12 rounded-full backdrop-blur-sm transition-all"
      >
        <ChevronRight className="w-6 h-6" />
      </Button>

      <div
        ref={videoContainerRef}
        className="w-full h-[100dvh] md:w-[430px] md:h-[932px] md:rounded-[32px] md:overflow-hidden md:shadow-[0_0_0_8px_rgba(255,255,255,0.05)] relative bg-gradient-to-br from-[#0d1117] via-[#161b22] to-[#0d1117]"
      >
        <div
          key={currentSlide}
          className="w-full h-full animate-in fade-in slide-in-from-right-4 duration-500"
        >
          {slides[currentSlide]}
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3 z-30 px-4">
          <Button
            onClick={() => setIsPlaying(!isPlaying)}
            variant="ghost"
            size="icon"
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 w-10 h-10 rounded-full transition-all shadow-lg"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </Button>

          <div className="flex gap-1.5 bg-black/30 backdrop-blur-md px-3 py-2 rounded-full">
            {Array.from({ length: totalSlides }).map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setCurrentSlide(i);
                  setIsPlaying(false);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  i === currentSlide
                    ? "bg-white w-6"
                    : "bg-white/30 w-1.5 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="absolute top-6 right-6 flex gap-2 z-30">
          <Button
            onClick={() => setIsMuted(!isMuted)}
            variant="ghost"
            size="icon"
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 w-10 h-10 rounded-full transition-all shadow-lg"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </Button>
          <Button
            onClick={() => router.push("/")}
            variant="ghost"
            size="icon"
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 w-10 h-10 rounded-full transition-all shadow-lg"
          >
            <Home className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
