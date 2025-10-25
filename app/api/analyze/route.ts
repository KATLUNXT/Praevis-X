import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log("[v0] Analyze request received:", { idea_text: body.idea_text?.substring(0, 50) })

    const backendUrl = process.env.BACKEND_URL || "http://localhost:8000"
    console.log("[v0] Connecting to backend:", backendUrl)

    const response = await fetch(`${backendUrl}/api/analyze`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    console.log("[v0] Backend response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0] Backend error:", errorText)
      return NextResponse.json(
        { error: `Backend error: ${response.status} - ${errorText}` },
        { status: response.status },
      )
    }

    const data = await response.json()
    console.log("[v0] Analysis successful:", { has_data: !!data })

    return NextResponse.json(data)
  } catch (error) {
    console.error("[v0] API route error:", error)
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to connect to backend. Make sure the backend server is running on port 8000.",
      },
      { status: 500 },
    )
  }
}
