"use client"

import { useRef, useCallback } from "react"

export function useJarvisAudio() {
  const audioContextRef = useRef<AudioContext | null>(null)
  const analyserNodeRef = useRef<AnalyserNode | null>(null)

  const play = useCallback(async (text: string) => {
    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
      const response = await fetch(`${backendUrl}/api/tts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      })

      if (!response.ok) {
        throw new Error("TTS failed")
      }

      const audioBlob = await response.blob()
      const audioUrl = URL.createObjectURL(audioBlob)

      // Initialize AudioContext on first use
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioContext()
      }

      const audioContext = audioContextRef.current
      const audio = new Audio(audioUrl)
      const source = audioContext.createMediaElementSource(audio)

      // Create analyser for visualization
      if (!analyserNodeRef.current) {
        analyserNodeRef.current = audioContext.createAnalyser()
        analyserNodeRef.current.fftSize = 256
      }

      source.connect(analyserNodeRef.current)
      analyserNodeRef.current.connect(audioContext.destination)

      await audio.play()

      // Cleanup
      audio.onended = () => {
        URL.revokeObjectURL(audioUrl)
      }
    } catch (error) {
      console.error("[v0] Audio playback error:", error)
    }
  }, [])

  return { play, analyserNodeRef }
}
