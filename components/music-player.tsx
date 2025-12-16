"use client"

import { useEffect, useRef, useState } from "react"
import { Music, SkipForward } from "lucide-react"
import { Button } from "@/components/ui/button"

// Placeholder untuk musik - user bisa ganti manual nanti
const MUSIC_TRACKS = [
  {
    name: "Track 1",
    src: "/music/track1.mp3", // User akan menambahkan file ini
  },
  {
    name: "Track 2",
    src: "/music/track2.mp3",
  },
  {
    name: "Track 3",
    src: "/music/track3.mp3",
  },
]

export default function MusicPlayer({ isMuted }: { isMuted: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : 0.3
    }
  }, [isMuted])

  useEffect(() => {
    if (audioRef.current && !isMuted) {
      audioRef.current.play().catch(() => {
        // Autoplay might be blocked
        setIsPlaying(false)
      })
    }
  }, [])

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % MUSIC_TRACKS.length)
  }

  const handleEnded = () => {
    nextTrack()
  }

  return (
    <div className="absolute top-8 left-8 z-10">
      <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
        <Music className="w-4 h-4 text-white" />
        <span className="text-white text-sm">{MUSIC_TRACKS[currentTrack].name}</span>
        <Button onClick={nextTrack} variant="ghost" size="icon" className="h-6 w-6 text-white hover:bg-white/20">
          <SkipForward className="w-3 h-3" />
        </Button>
      </div>
      <audio ref={audioRef} src={MUSIC_TRACKS[currentTrack].src} onEnded={handleEnded} loop={false} />
    </div>
  )
}
