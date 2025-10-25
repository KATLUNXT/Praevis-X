from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import Optional, List, Dict
import os
from dotenv import load_dotenv
import json
import random
from openai import OpenAI
import praw
from pytrends.request import TrendReq
import pandas as pd # Import pandas to handle the warning

# --- Environment & App Setup ---
load_dotenv()
app = FastAPI(title="Praevis X API - Conversational")
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# KEY FIX: This handles the Pytrends FutureWarning
pd.set_option('future.no_silent_downcasting', True)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Pydantic Models (unchanged) ---
class TTSRequest(BaseModel): text: str
class ChatMessage(BaseModel): role: str; content: str
class ChatRequest(BaseModel): messages: List[ChatMessage]
class AnalysisData(BaseModel): mrs_score: float; risk_index: int; verdict: str; pain_points: List[str]; keywords: List[str]; behavioral_twins: List[Dict[str, str]]; reddit_posts: List[Dict[str, str]]; google_trend: List[float]; monte_carlo_points: List[List[float]]
class ChatResponse(BaseModel): content: str; analysis_data: Optional[AnalysisData] = None

# --- Helper Functions (unchanged) ---
def generate_monte_carlo(risk_index: int, behavioral_twins: List[Dict[str, str]]) -> List[List[float]]:
    points = []; base_spread = risk_index * 0.5; twin_names = " ".join([t.get("name", "").lower() for t in behavioral_twins])
    if "skeptic" in twin_names: base_spread *= 1.5
    if "early adopter" in twin_names: base_spread *= 0.7
    if len(behavioral_twins) >= 2:
        c1, c2 = [random.uniform(-3, 0), random.uniform(-3, 0), 0], [random.uniform(0, 3), random.uniform(0, 3), 0]
        for _ in range(500): points.append([random.gauss(c1[0], base_spread), random.gauss(c1[1], base_spread), random.gauss(c1[2], base_spread * 0.5)])
        for _ in range(500): points.append([random.gauss(c2[0], base_spread), random.gauss(c2[1], base_spread), random.gauss(c2[2], base_spread * 0.5)])
    else:
        offset = [2, 2, 1] if "early adopter" in twin_names else [0, 0, 0]
        for _ in range(1000): points.append([random.gauss(offset[0], base_spread), random.gauss(offset[1], base_spread), random.gauss(offset[2], base_spread)])
    return points

def perform_full_analysis(idea_text: str) -> AnalysisData:
    keyword_prompt = f"Extract 3-5 relevant keywords for searching market data from this idea: '{idea_text}'. Respond with a JSON object: {{\"keywords\": [\"kw1\", \"kw2\"]}}"
    keyword_response = client.chat.completions.create(model="gpt-4o-mini", messages=[{"role": "user", "content": keyword_prompt}], response_format={"type": "json_object"})
    keyword_data = json.loads(keyword_response.choices[0].message.content)
    keywords = keyword_data.get("keywords", [])
    if not keywords: raise ValueError("AI failed to extract keywords.")
    
    reddit_posts = []; reddit_summary = "No relevant Reddit data found."
    try:
        reddit = praw.Reddit(client_id=os.getenv("REDDIT_CLIENT_ID"), client_secret=os.getenv("REDDIT_CLIENT_SECRET"), user_agent=os.getenv("REDDIT_USER_AGENT", "Praevis X Bot v1"))
        subreddit = reddit.subreddit("startups+smallbusiness");
        for post in subreddit.search(" OR ".join(keywords), limit=5): reddit_posts.append({"title": post.title, "text": post.selftext[:150] + "..."})
        if reddit_posts: reddit_summary = "Discussions indicate themes like: " + ", ".join([p['title'] for p in reddit_posts])
    except Exception as e: print(f"Reddit error: {e}")

    google_trend = []; trends_summary = "Google Trends data is inconclusive."
    try:
        pytrends = TrendReq()
        pytrends.build_payload(keywords, timeframe='today 12-m')
        trend_data = pytrends.interest_over_time()
        if not trend_data.empty:
            google_trend = trend_data.mean(axis=1).tolist()
            if google_trend:
                avg_interest = sum(google_trend) / len(google_trend)
                trends_summary = f"Interest is {'high' if avg_interest > 60 else 'moderate' if avg_interest > 30 else 'low'} (avg score {avg_interest:.0f}/100)."
    except Exception as e: print(f"Google Trends error: {e}")

    market_context = f"- Reddit Summary: {reddit_summary}\n- Google Trends Velocity: {trends_summary}"
    synthesis_prompt = f"""You are Praevis X, a sassy startup analyst. Synthesize the user's idea with the provided market data.
    **Idea:** "{idea_text}"
    **Market Data:**\n{market_context}
    **Task:** Based on the idea AND data, generate a complete analysis. Respond ONLY with JSON:
    {{"mrs_score": number, "risk_index": number, "verdict": "sassy verdict referencing market data", "pain_points": ["Must be a list of 1-3 items"], "behavioral_twins": [{{"name": "Persona", "description": "desc"}}]}}
    """
    synthesis_response = client.chat.completions.create(model="gpt-4o", messages=[{"role": "user", "content": synthesis_prompt}], response_format={"type": "json_object"})
    ai_data = json.loads(synthesis_response.choices[0].message.content)
    monte_carlo_points = generate_monte_carlo(int(ai_data["risk_index"]), ai_data.get("behavioral_twins", []))
    
    return AnalysisData(
        mrs_score=float(ai_data["mrs_score"]), risk_index=int(ai_data["risk_index"]), verdict=ai_data["verdict"],
        pain_points=ai_data.get("pain_points", []), keywords=keywords, behavioral_twins=ai_data.get("behavioral_twins", []),
        reddit_posts=reddit_posts, google_trend=google_trend if google_trend else [0]*12, monte_carlo_points=monte_carlo_points
    )

# --- API Endpoints ---
@app.get("/")
async def root(): return {"message": "Praevis X API is running"}

@app.post("/api/tts")
async def text_to_speech(request: TTSRequest):
    from elevenlabs.client import ElevenLabs
    api_key = os.getenv("ELEVENLABS_API_KEY");
    if not api_key: raise HTTPException(500, "ElevenLabs API key not configured")
    client = ElevenLabs(api_key=api_key)
    audio_stream = client.text_to_speech.convert(voice_id="pNInz6obpgDQGcFmaJgB", text=request.text, model_id="pBZVCk298iJlHAcHQwLr")
    return StreamingResponse(iter([b"".join(audio_stream)]), media_type="audio/mpeg")

@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    system_prompt = """You are Praevis X, an elite AI startup strategist...""" # (This long prompt is unchanged)
    
    messages_for_api = [{"role": "system", "content": system_prompt}] + [msg.model_dump() for msg in request.messages]
    is_initial_analysis = len(request.messages) == 2

    if is_initial_analysis:
        try:
            user_idea = request.messages[-1].content
            analysis_results = perform_full_analysis(user_idea)
            
            ## KEY FIX ##
            # We now check if the pain_points list exists and has items.
            # If not, we provide a safe, generic follow-up question.
            if analysis_results.pain_points:
                follow_up_topic = analysis_results.pain_points[0]
                conversational_reply = f"{analysis_results.verdict} Now, look at the data I've pulled. The riskiest part seems to be '{follow_up_topic}'. What's your plan to tackle that first?"
            else:
                conversational_reply = f"{analysis_results.verdict} The initial data looks interesting. What do you personally see as the biggest challenge to getting your first 10 customers?"

            return ChatResponse(
                content=conversational_reply,
                analysis_data=analysis_results
            )
        except Exception as e:
            print(f"Error during full analysis: {e}")
            raise HTTPException(status_code=500, detail="I had trouble running the analysis. Please try rephrasing your idea.")
    else:
        try:
            response = client.chat.completions.create(model="gpt-4o", messages=messages_for_api)
            ai_content = response.choices[0].message.content
            return ChatResponse(content=ai_content, analysis_data=None)
        except Exception as e:
            print(f"Error during chat completion: {e}")
            raise HTTPException(status_code=500, detail="I had trouble responding. Please try again.")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)