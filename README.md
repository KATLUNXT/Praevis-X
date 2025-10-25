# Praevis X MVP

A sophisticated web application acting as a "Cognitive Operating System" for startup idea validation. Features a modern minimalistic interface with an animated orb, AI-powered analysis, and comprehensive market insights.

## Features

- **Animated Genesis Orb**: Beautiful WebGL visualization that pulses during analysis
- **AI-Powered Analysis**: Comprehensive startup idea validation with MRS score and risk assessment
- **Real-Time Market Insights**: Reddit sentiment analysis and Google Trends integration
- **Monte Carlo Simulation**: Statistical risk modeling with data visualization
- **Pivot Analysis**: Re-evaluate ideas with suggested modifications
- **Supabase Integration**: Waitlist management and user data storage
- **Modern UI**: Clean, minimalistic design with glassmorphic elements

## Tech Stack

### Frontend
- Next.js 15 (App Router with Server Actions)
- React 19+ with TypeScript
- Vercel AI SDK (OpenAI integration)
- OGL (WebGL library for the orb)
- Tailwind CSS v4
- Zustand (state management)
- Supabase (database & authentication)

## Getting Started

### Prerequisites

**No external setup required!** The app uses:
- Vercel AI Gateway (pre-configured, no API key needed)
- Supabase (already connected in v0)

### Running the App

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to see the app.

### Pages

- `/` - Home page with product overview
- `/about` - About Praevis X and mission
- `/waitlist` - Join the waitlist
- `/contact` - Contact form and FAQ
- `/analyze` - AI-powered idea validation (main feature)

## Project Structure

\`\`\`
praevis-x/
├── app/
│   ├── actions/
│   │   └── analyze.ts       # Server Actions for AI analysis
│   ├── analyze/             # Main analysis page
│   ├── about/               # About page
│   ├── waitlist/            # Waitlist signup
│   └── contact/             # Contact page
├── components/
│   ├── orb.tsx              # WebGL animated orb
│   ├── pill-nav.tsx         # Navigation component
│   └── ui/                  # shadcn/ui components
├── store/
│   └── use-app-store.ts     # Zustand state management
├── lib/
│   └── supabase/            # Supabase client utilities
├── types/
│   └── analysis.ts          # TypeScript types
└── scripts/
    └── 001_create_waitlist.sql  # Database setup
\`\`\`

## How It Works

### Analysis Flow

1. **User Input**: User describes their startup idea on `/analyze`
2. **Input Assessment**: AI checks if the idea has enough detail (problem, audience, solution)
3. **Clarification** (if needed): AI asks follow-up questions
4. **Full Analysis**: AI generates:
   - MRS Score (0-100): Market-Ready Score
   - Risk Index (1-10): Risk level assessment
   - Verdict: Brutally honest feedback
   - Pain Points: Major challenges to address
   - Keywords: Market research terms
   - Monte Carlo Simulation: 1000 data points showing risk distribution
5. **Results Display**: Beautiful cards showing all analysis data
6. **Pivot Analysis**: User can suggest modifications and get re-evaluated

### Server Actions

The app uses Next.js Server Actions instead of a separate backend:

\`\`\`typescript
// app/actions/analyze.ts
export async function analyzeIdea(ideaText: string, pivotText?: string) {
  // Uses Vercel AI SDK with AI Gateway
  const { object } = await generateObject({
    model: "openai/gpt-4o-mini",
    schema: analysisSchema,
    prompt: analysisPrompt,
  })
  
  return object
}
\`\`\`

This approach:
- ✅ Works immediately in v0 preview
- ✅ No backend server needed
- ✅ No API key configuration required
- ✅ Uses Vercel AI Gateway automatically

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Supabase environment variables are already configured
4. Deploy

The app will work immediately - no additional setup needed!

## Troubleshooting

### Analysis Not Working

**Check the browser console** for `[v0]` prefixed messages:

\`\`\`
[v0] Starting analysis for idea: ...
[v0] Analysis data received: ...
\`\`\`

If you see errors:
1. Make sure you're connected to the internet
2. Check that Supabase integration is connected (v0 sidebar → Connect)
3. Try refreshing the page

### Orb Not Rendering

**Problem**: The animated orb doesn't appear

**Solution**:
1. Check browser console for WebGL errors
2. Make sure your browser supports WebGL 2.0
3. Try Chrome or Firefox (recommended)
4. Check that `components/orb.css` is loaded

### Waitlist Form Issues

**Problem**: Waitlist form doesn't submit

**Solution**:
1. Check Supabase integration in v0 sidebar (Connect section)
2. Verify the `waitlist` table exists (run `scripts/001_create_waitlist.sql`)
3. Check browser console for error messages

### Development Tips

- **Console logs**: Look for `[v0]` prefixed messages in browser DevTools
- **Hot reload**: Save files to see changes immediately
- **State debugging**: Use React DevTools to inspect Zustand store
- **Supabase data**: Check the v0 sidebar → Connect → Supabase to view database tables

## API Reference

### Server Actions

#### `analyzeIdea(ideaText: string, pivotText?: string)`

Analyzes a startup idea using AI.

**Parameters:**
- `ideaText`: The startup idea description
- `pivotText` (optional): Suggested modification to the idea

**Returns:**
\`\`\`typescript
// Clarification needed
{
  clarification_needed: true,
  questions: string[]
}

// Full analysis
{
  mrs_score: number,
  risk_index: number,
  verdict: string,
  pain_points: string[],
  keywords: string[],
  reddit_posts: Array<{title: string, text: string}>,
  google_trend: number[],
  monte_carlo_points: number[][]
}

// Pivot analysis
{
  pivot: true,
  verdict: string
}
\`\`\`

## License

MIT

---

Built with [Next.js](https://nextjs.org), [Vercel AI SDK](https://sdk.vercel.ai), and [Supabase](https://supabase.com).
# Praevis-X
