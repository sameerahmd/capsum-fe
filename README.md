# Capsum — Frontend

A demo UI for [Capsum](https://github.com/sameerahmd/capsum-fe.git),
an AI video captioning agent. Paste or upload a `tasks.json`-shaped payload,
send it to the backend API, and see the generated captions — in all four
styles — rendered back as caption cues.

> This frontend is a demo layer only. The actual hackathon submission is the
> backend's Docker image, run as a batch job. This app just makes the
> pipeline demonstrable in a browser.

**Backend repo:** https://github.com/sameerahmd/capsum-fe.git
— set that up first, since this app needs it running to do anything.

---

## Requirements

- Node.js 18+
- The [backend](https://github.com/<your-username>/video-captioning-agent)
  running locally or deployed somewhere reachable

## 1. Clone the repo

```bash
git clone https://github.com/<your-username>/video-captioning-agent-fe.git
cd video-captioning-agent-fe
```

## 2. Install dependencies

```bash
npm install
```

## 3. Point the app at your backend

Create a `.env` file in the repo root:

```env
VITE_API_URL=http://localhost:8000
```

Replace with your backend's deployed URL if you're not running it locally
(e.g. a Cloud Run or Replit URL).

## 4. Run the dev server

```bash
npm run dev
```

Open the printed local URL (typically `http://localhost:5173`).

## 5. Try it

- Click **"Caption your video now"** on the cover page to scroll to the
  upload section
- Click **"Use example clip"** to load a sample `tasks.json`, or paste/upload
  your own in the same shape:

```json
[
  {
    "task_id": "v1",
    "video_url": "https://storage.googleapis.com/amd-hackathon-clips/1860079-uhd_2560_1440_25fps.mp4",
    "styles": ["formal", "sarcastic", "humorous_tech", "humorous_non_tech"]
  }
]
```

- Click **"Generate captions"** — the app calls the backend's `POST /process`
  endpoint and renders the four styled captions per task once processing
  completes

---

## CORS note

If you see a CORS error in the browser console, the backend needs to allow
this frontend's origin. In the backend's `app.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # add your deployed FE URL here too
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Project structure

```
video-captioning-agent-fe/
├── index.html
├── tailwind.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── api/
│   │   └── captionApi.js       # POST /process wrapper
│   ├── components/
│   │   ├── CoverPage.jsx
│   │   ├── SubtitleCycle.jsx    # animated hero caption bar
│   │   ├── UploadSection.jsx
│   │   └── ResultCard.jsx
│   └── data/
│       └── sampleTasks.js
```

## Build for production

```bash
npm run build
```

Output goes to `dist/` — deployable to Vercel, Netlify, or any static host.