# Echoes of India (भारत की गूँज)
### *Computational Organology & Physical Acoustic Sound Synthesis*

A museum-grade digital humanities platform and computational organology lab that revives the sound of India's historical, near-extinct, and rare musical instruments from temple carvings, murals, and ancient manuscripts into living, playable audio.

> **Project Concept Prepared by**: Ranjeet  
> **Academic Program**: Collaborative Program — Masai School × IIT Patna  
> **Theoretical Grounding**: *Natya Shastra*, *Sangita Ratnakara*, *Silappadikaram*, *Kama Sutra*

---

## 🏛️ Directory Structure

```
echoes-from-india-main/
├── backend/                       # Python FastAPI Backend & Organology Services
│   ├── app/
│   │   ├── api/                   # REST API routes (instruments, vision, rag, audio, songs)
│   │   ├── models/                # Pydantic v2 data schemas
│   │   ├── services/              # Morphological vision classifier, Treatises RAG, Acoustic DSP
│   │   └── data/                  # Organological JSON databases & treatise corpus
│   ├── tests/                     # Pytest suite
│   ├── requirements.txt           # Python dependencies
│   └── Dockerfile                 # Backend containerization
│
├── frontend/                      # React 19 + TypeScript + Vite + TailwindCSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── VisionScanner/     # Morphological photo scan, feature localization & match scoring
│   │   │   ├── KnowledgePanel/    # Historical dossier, regional map, ancient slokas & treatises
│   │   │   ├── VirtualPlayStudio/ # Tactile string/idiophone/drum studio + audio visualizer
│   │   │   ├── RhythmGame/        # Falling tiles rhythm engine with Indian Sargam mappings
│   │   │   ├── CulturalArchive/   # Searchable museum catalog (Tata, Sushira, Avanaddha, Ghana)
│   │   │   └── KioskMode/         # Touchscreen exhibition kiosk with auto-tour
│   │   ├── services/              # Web Audio procedural synthesis & API client
│   │   └── types/                 # Shared TypeScript interfaces
│   ├── package.json
│   ├── vite.config.ts             # Proxies /api -> backend http://localhost:8000
│   └── Dockerfile                 # Frontend containerization
│
├── docs/                          # Architecture diagrams, API specs & organology guide
├── docker-compose.yml             # Single-command multi-container launch
├── dev.sh                         # Development launcher script
├── Makefile                       # Development & test automation tasks
└── README.md
```

---

## 🚀 Quick Start

### 1. Unified One-Click Launch (Frontend + Backend)
```bash
./start.sh
```
- **Frontend UI**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:8000](http://localhost:8000) (Interactive Swagger Docs at `/docs`)

### 2. Run with Docker Compose
```bash
docker-compose up --build
```

### 3. Run Services Separately

**Backend**:
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

**Frontend**:
```bash
cd frontend
npm install
npm run dev
```

**Run Backend Tests**:
```bash
backend/venv/bin/pytest backend/tests/
```

---

## 🎼 5-Stage Core Pipeline + Rhythm Extension

1. **Image Upload & Capture**: Upload or photograph museum exhibits, temple stone reliefs, cave murals, or palm-leaf manuscripts.
2. **Organological Morphological Scan**: Multimodal feature extraction (gourd resonators, Jivari flat bridges, string arrays, membrane heads) with explainable attribute scoring.
3. **Historical Knowledge Dossier**: Verified civilizational lineage, material composition breakdown, and canonical Sanskrit & Tamil treatise citations (*Natya Shastra*, *Sangita Ratnakara*, *Silappadikaram*).
4. **Procedural Acoustic DSP Synthesis**: Web Audio API physical modeling (*Jivari* overtone phase dispersion, gourd cavity formants, silk/wire string impedance, hydro-acoustic porcelain damping, dual-head dough/syahi drum acoustics).
5. **Interactive Virtual Play Studio**: Tactile string strumming, *Meend* microtonal pitch bending, *Jal Tarang* water-level tuning, *Pakhawaj* bol pads with 12-beat Chautal Dhrupad loops, and live WAV audio recording.
6. **Interactive Rhythm Engine**: Falling-tile rhythm game ("Hear History Play a Familiar Tune") powered by reconstructed instrument soundfonts and Indian Sargam scales.

---

## 📜 Academic Attribution & Theoretical Grounding
- **Masai School × IIT Patna** AI/ML Collaborative Project
- **Primary Musicological Treatises**:
  - *Natya Shastra* by Bharata Muni (c. 200 BCE – 200 CE)
  - *Sangita Ratnakara* by Sharngadeva (13th Century CE)
  - *Silappadikaram* by Ilango Adigal (c. 2nd – 5th Century CE)
  - *Kama Sutra* (Udaka Vadya / 64 Kalas) by Vatsyayana
