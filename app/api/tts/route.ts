import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log("[v0] TTS request received")

    const backendUrl = process.env.BACKEND_URL || "http://localhost:8000"

    const response = await fetch(`${backendUrl}/api/tts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0] TTS backend error:", errorText)
      return NextResponse.json({ error: `TTS error: ${response.status}` }, { status: response.status })
    }

    // Stream the audio response
    const audioBuffer = await response.arrayBuffer()

    return new NextResponse(audioBuffer, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Disposition": "attachment; filename=speech.mp3",
      },
    })
  } catch (error) {
    console.error("[v0] TTS API route error:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Failed to connect to TTS service",
      },
      { status: 500 },
    )
  }
}
