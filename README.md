# Echoes of India (Bharat Ki Goonj)

AI-powered digital museum and physical acoustic synthesis platform reviving historical, rare, and near-extinct Indian musical instruments.

- **Live Deployment:** https://echoes-of-india-sigma.vercel.app
- **Interactive 60fps Intro:** https://echoes-of-india-sigma.vercel.app/intro.html

## Directory Structure

```text
Echos-from-india/
├── backend/                       # Python FastAPI REST backend & AI services
│   ├── app/
│   │   ├── api/                   # REST routes (instruments, vision, rag, audio, songs)
│   │   ├── models/                # Pydantic schemas
│   │   ├── services/              # Vision inference, Treatise RAG, Acoustic DSP
│   │   └── data/                  # Organological instrument JSON databases
│   ├── tests/                     # Pytest test suite
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/                      # React 19 + TypeScript + Vite + Tailwind CSS
│   ├── public/                    # Custom SVG logo, intro.html, promo.mp4, legal pages
│   └── src/
│       ├── components/            # VisionScanner, KnowledgePanel, VirtualPlayStudio, RhythmGame, CulturalArchive, KioskMode
│       ├── services/              # Web Audio procedural DSP synthesis & API client
│       └── types/
├── docs/                          # Architecture, API specs & organology guide
├── docker-compose.yml
├── start.sh
└── README.md
```

## Quick Start

### 1. Unified Launch (Frontend + Backend)

```bash
./start.sh
```

- Frontend UI: `http://localhost:3000`
- Backend API: `http://localhost:8000` (Swagger at `/docs`)

### 2. Docker Compose

```bash
docker-compose up --build
```

### 3. Run Services Separately & Tests

```bash
cd backend && python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

```bash
cd frontend && npm install && npm run dev
```

```bash
pytest backend/tests/
```

## Core Pipeline

1. **Artifact Intake & Vision Recognition:** Upload photos of temple carvings, murals, or relics to extract morphological organology cues.
2. **Treatise RAG & Historical Dossier:** Surfaces verified historical context, regional mapping, and citations from classical treatises.
3. **Procedural Web Audio DSP:** Synthesizes Jivari buzzing dispersion, gourd cavity formants, hydro-acoustic Jal Tarang resonance, and 12-beat Chautal Pakhawaj patterns in real time.
4. **Virtual Play Studio & Rhythm Game:** Play reconstructed instruments interactively and record live WAV takes.

## Academic Attribution

Primary musicological treatises referenced:
- *Natya Shastra* by Bharata Muni (c. 200 BCE to 200 CE)
- *Sangita Ratnakara* by Sharngadeva (13th Century CE)
- *Silappadikaram* by Ilango Adigal (c. 2nd to 5th Century CE)
- *Kama Sutra* (Udaka Vadya / 64 Kalas) by Vatsyayana
