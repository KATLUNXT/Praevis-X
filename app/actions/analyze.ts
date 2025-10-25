"use server"

import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"

export async function analyzeIdea(ideaText: string, pivotText?: string) {
  try {
    console.log("[v0] Server action: Starting analysis")
    console.log("[v0] Idea text:", ideaText.substring(0, 100))
    console.log("[v0] Is pivot:", !!pivotText)

    const apiKey = process.env.OPENAI_API_KEY
    console.log("[v0] API Key present:", !!apiKey)

    if (!apiKey) {
      throw new Error("OPENAI_API_KEY environment variable is not set. Please add it in the Vars section.")
    }

    const model = openai("gpt-4o-mini", {
      apiKey: apiKey,
    })

    console.log("[v0] Model created successfully")

    // If pivot analysis
    if (pivotText) {
      console.log("[v0] Starting pivot analysis")

      const { text } = await generateText({
        model,
        prompt: `You are Praevis X, a brutally honest startup advisor. 

Original Idea: ${ideaText}

Suggested Pivot: ${pivotText}

Re-evaluate the idea with this pivot. Respond with ONLY a JSON object in this exact format:
{
  "verdict": "your 2-3 sentence verdict here"
}

Be sassy and direct.`,
      })

      console.log("[v0] Pivot response:", text)
      const result = JSON.parse(text)
      return { pivot: true, verdict: result.verdict }
    }

    // Step 1: Input Assessment
    console.log("[v0] Step 1: Input assessment")

    const { text: assessmentText } = await generateText({
      model,
      prompt: `Assess if the following startup idea description is sufficiently detailed for analysis (mentions problem, audience, solution): 

'${ideaText}'

Respond with ONLY a JSON object in this exact format:
{
  "sufficient": true or false,
  "questions": ["question 1", "question 2", "question 3"]
}

If sufficient is true, questions can be an empty array.`,
    })

    console.log("[v0] Assessment response:", assessmentText)
    const assessment = JSON.parse(assessmentText)

    // If not sufficient, return clarification questions
    if (!assessment.sufficient) {
      console.log("[v0] Clarification needed")
      return {
        clarification_needed: true,
        questions: assessment.questions || ["Please provide more details about your idea."],
      }
    }

    // Step 2: Full AI Analysis
    console.log("[v0] Step 2: Full analysis")

    const { text: analysisText } = await generateText({
      model,
      prompt: `You are Praevis X: a sassy, unfiltered, brilliant but brutally honest startup co-founder. You tell founders the TRUTH, even if it stings. You're witty, sharp, and don't sugarcoat anything.

Analyze this startup idea: '${ideaText}'

Respond with ONLY a JSON object in this exact format:
{
  "mrs_score": 75,
  "risk_index": 6,
  "verdict": "Your brutally honest 2-3 sentence verdict here",
  "pain_points": ["pain point 1", "pain point 2", "pain point 3"],
  "keywords": ["keyword1", "keyword2", "keyword3"]
}

Requirements:
- mrs_score: number between 0-100 (Market-Ready Score)
- risk_index: integer between 1-10 (1=low risk, 10=high risk)
- verdict: 2-3 sentences of brutally honest feedback (be sassy!)
- pain_points: array of 3-5 major challenges
- keywords: array of 3-5 keywords for market research`,
    })

    console.log("[v0] Analysis response:", analysisText)
    const analysis = JSON.parse(analysisText)

    console.log("[v0] Analysis parsed:", {
      mrs_score: analysis.mrs_score,
      risk_index: analysis.risk_index,
    })

    // Generate Monte Carlo simulation points
    const monteCarloPoints = generateMonteCarloPoints(analysis.risk_index)

    // Mock Reddit and Google Trends data
    const redditPosts = [
      {
        title: `Discussion about ${analysis.keywords[0] || "startups"}`,
        text: "Community insights and feedback...",
      },
      {
        title: `${analysis.keywords[1] || "business"} trends`,
        text: "Market analysis and opportunities...",
      },
    ]

    const googleTrend = Array.from({ length: 12 }, () => Math.floor(Math.random() * 100))

    const result = {
      mrs_score: analysis.mrs_score,
      risk_index: analysis.risk_index,
      verdict: analysis.verdict,
      pain_points: analysis.pain_points,
      keywords: analysis.keywords,
      reddit_posts: redditPosts,
      google_trend: googleTrend,
      monte_carlo_points: monteCarloPoints,
    }

    console.log("[v0] Returning result")
    return result
  } catch (error) {
    console.error("[v0] Server action error:", error)
    if (error instanceof Error) {
      console.error("[v0] Error message:", error.message)
      throw new Error(`Analysis failed: ${error.message}`)
    }
    throw new Error("Analysis failed with unknown error")
  }
}

// Helper function to generate Monte Carlo simulation points
function generateMonteCarloPoints(riskIndex: number): number[][] {
  const points: number[][] = []
  const spread = riskIndex * 0.5 // Higher risk = more spread

  for (let i = 0; i < 1000; i++) {
    const x = gaussianRandom(0, spread)
    const y = gaussianRandom(0, spread)
    const z = gaussianRandom(0, spread)
    points.push([x, y, z])
  }

  return points
}

// Helper function for Gaussian random distribution
function gaussianRandom(mean: number, stdDev: number): number {
  const u1 = Math.random()
  const u2 = Math.random()
  const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
  return z0 * stdDev + mean
}
