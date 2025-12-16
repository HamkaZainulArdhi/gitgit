"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Github } from "lucide-react"
import { useRouter } from "next/navigation"

export default function LandingPage() {
  const [username, setUsername] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!username.trim()) return

    setIsLoading(true)
    router.push(`/wrapped/${encodeURIComponent(username)}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0d1117] via-[#1a1f2e] to-[#0d1117] flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in duration-1000">
        {/* Logo/Icon */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-50" />
            <Github className="w-24 h-24 text-white relative" />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-4">
          <h1 className="text-6xl md:text-7xl font-bold text-white tracking-tight text-balance">Git Wrapped</h1>
          <p className="text-xl md:text-2xl text-gray-300 text-balance">Your coding year in review</p>
          <p className="text-base md:text-lg text-gray-400 max-w-lg mx-auto text-pretty">
            Discover your GitHub stats for 2024. See your commits, streaks, and coding patterns wrapped up beautifully.
          </p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4 pt-8">
          <div className="relative">
            <Input
              type="text"
              placeholder="Enter your GitHub username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="h-14 px-6 text-lg bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:bg-white/15 focus:border-blue-400 transition-all"
              disabled={isLoading}
            />
          </div>
          <Button
            type="submit"
            size="lg"
            disabled={!username.trim() || isLoading}
            className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-0 transition-all"
          >
            {isLoading ? "Loading..." : "View My Wrapped"}
          </Button>
        </form>

        {/* Footer */}
        <p className="text-sm text-gray-500 pt-8">Made with ❤️ for the developer community</p>
      </div>
    </div>
  )
}
