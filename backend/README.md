# Praevis X Backend

FastAPI backend for Praevis X idea validation platform.

## Setup

1. Install dependencies:
\`\`\`bash
pip install -r requirements.txt
\`\`\`

2. Create `.env` file with your API keys (see `.env.example`)

3. Run the server:
\`\`\`bash
python main.py
\`\`\`

Server will run on `http://localhost:8000`

## API Endpoints

- `POST /api/tts` - Convert text to speech
- `POST /api/analyze` - Analyze startup idea (with optional pivot)

## Required API Keys

- **OpenAI**: Get from https://platform.openai.com/api-keys
- **ElevenLabs**: Get from https://elevenlabs.io/app/settings/api-keys
- **Reddit**: Create app at https://www.reddit.com/prefs/apps

## Troubleshooting

### "Failed to fetch" error in frontend

**Problem**: Frontend can't connect to backend

**Solutions**:
1. Make sure the backend server is running on port 8000
2. Check that you see "Praevis X API is running" when visiting http://localhost:8000
3. Verify CORS is enabled (should allow all origins in development)
4. Check browser console for detailed error messages with `[v0]` prefix

### "OpenAI API key not configured"

**Problem**: Missing or invalid OpenAI API key

**Solutions**:
1. Create a `.env` file in the `backend/` directory
2. Add your OpenAI API key: `OPENAI_API_KEY=sk-...`
3. Restart the backend server

### Reddit/Google Trends errors

**Problem**: Reddit or Google Trends data unavailable

**Solutions**:
- These are optional features - the app will work without them
- Reddit posts will show "Reddit data unavailable"
- Google Trends will use fallback data
- To fix: Add Reddit API credentials to `.env` file

### Port 8000 already in use

**Problem**: Another process is using port 8000

**Solutions**:
1. Find and kill the process: `lsof -ti:8000 | xargs kill -9` (Mac/Linux)
2. Or change the port in `main.py`: `uvicorn.run(app, host="0.0.0.0", port=8001)`
3. Update `BACKEND_URL` in frontend `.env.local` to match
