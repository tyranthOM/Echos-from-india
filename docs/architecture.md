# Echoes of India — Complete System Architecture & Tech Stack

A comprehensive architectural specification of the **Echoes of India (भारत की गूँज)** platform — a computational organology and physical acoustic sound synthesis system reviving historical, extinct, and rare Indian musical instruments.

---

## 🏛️ 1. High-Level Architectural Diagram

```
+---------------------------------------------------------------------------------------------------+
|                                          CLIENT LAYER                                             |
|                     React 19 + TypeScript 5.7 + Vite 6.2 + Tailwind CSS 3.4                       |
|                                                                                                   |
|  +---------------------------+  +---------------------------+  +--------------------------------+ |
|  | Artifact Scanner          |  | Historical Dossier        |  | Virtual Play Studio            | |
|  | - HTML5 Canvas & Camera   |  | - Canonical Treatises     |  | - Plucked/Bowed Strings (Tata) | |
|  | - Morphological Analysis  |  | - Organological Citations |  | - Ceramic Bowls (Jal Tarang)   | |
|  | - Visual Feature Bounding |  | - Geographical Provenance |  | - Barrel Drums (Pakhawaj)      | |
|  | - Confidence Scoring      |  | - Material Breakdown      |  | - Realtime Spectrum Visualizer | |
|  +---------------------------+  +---------------------------+  +--------------------------------+ |
|  +---------------------------+  +---------------------------+  +--------------------------------+ |
|  | Interactive Rhythm Engine |  | Cultural Museum Archive   |  | Touchscreen Exhibition Kiosk   | |
|  | - 4-Lane Falling Tiles    |  | - 4 Natya Shastra Clases  |  | - Auto-Curated Exhibit Tour    | |
|  | - Indian Sargam Mappings  |  | - Extinction Status Filter|  | - Large-Format Display Mode    | |
|  | - 60 FPS RequestAnimation |  | - Full-Text Search        |  | - Ambient Tanpura Drone        | |
|  +---------------------------+  +---------------------------+  +--------------------------------+ |
|                                                                                                   |
|                                  WEB AUDIO DSP SOUND ENGINE                                       |
|        - Karplus-Strong Plucked Strings           - Jivari Flat-Bridge Phase Perturbation         |
|        - Dual-Tumba Helmholtz Cavity Filters      - Hydro-Acoustic Water Damping (Jal Tarang)     |
|        - Double-Head Drum Acoustics (Syahi/Dough) - Bi-directional MediaRecorder (WAV Export)     |
+-------------------------------------------------+-------------------------------------------------+
                                                  |
                                                  | HTTP / REST (JSON Over TLS)
                                                  v
+---------------------------------------------------------------------------------------------------+
|                                         BACKEND LAYER                                             |
|                              Python 3.11+ / FastAPI Microservices                                 |
|                                                                                                   |
|  +---------------------------+  +---------------------------+  +--------------------------------+ |
|  | /vision/classify          |  | /rag/query                |  | /audio/synthesize-params       | |
|  | - Image Base64 Ingestion  |  | - Sanskrit/Tamil Shlokas  |  | - Resonator Center Freq (Hz)   | |
|  | - Aspect Ratio & Palette  |  | - Treatise Citations      |  | - Jivari Buzz Dispersion       | |
|  | - Attribute Classification|  | - Organological Analysis  |  | - Cavity Formant Q-Factors     | |
|  +---------------------------+  +---------------------------+  +--------------------------------+ |
|  +---------------------------+  +---------------------------+  +--------------------------------+ |
|  | /instruments              |  | /songs                    |  | /archive/stats                 | |
|  | - Complete 13 Instruments |  | - Classical Heritage Ragas|  | - Organological Metrics        | |
|  | - Filter by Era & Family  |  | - Sargam Scale Mappings   |  | - Extinction Distribution      | |
|  +---------------------------+  +---------------------------+  +--------------------------------+ |
+-------------------------------------------------+-------------------------------------------------+
                                                  |
                                                  v
+---------------------------------------------------------------------------------------------------+
|                                    DATA & KNOWLEDGE LAYER                                         |
|  - Canonical Musicological Treatises: Natya Shastra, Sangita Ratnakara, Silappadikaram, Kama Sutra|
|  - Organological Physical Acoustic Matrices: Wood density, silk tension, air cavity resonances    |
|  - Heritage Song Charts: Raga Bhupali, Yaman, Bilawal, Vande Mataram, Raghupati Raghava          |
|  - Structured Morphological Attribute Graph: 13 Master Instruments & Reference Embeddings         |
+---------------------------------------------------------------------------------------------------+
```

---

## 🛠️ 2. Complete Technology Stack Matrix

| Layer / Subsystem | Technology | Version | Key Responsibility / Architectural Role |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React | 19.0.0 | Declarative component hierarchy, virtual DOM, unified application state |
| **Language (Client)** | TypeScript | 5.7.3 | Static typing, interface contracts, compile-time type safety across organological models |
| **Build Tool & Bundler** | Vite | 6.2.0 | Instant HMR, tree-shaking, production bundle minification, dev server proxy |
| **Styling & Design System** | Tailwind CSS | 3.4.17 | Custom heritage design tokens (saffron, terracotta, indigo, parchment), dark-mode palette |
| **PostCSS & CSS Engine** | PostCSS + Autoprefixer | 8.5.3 / 10.4.21 | Vendor prefixing, CSS AST transformations |
| **Iconography** | Lucide React | 1.16.0 | Semantic UI icons (music, scan-line, book-open, library, sliders) |
| **Acoustic Audio Synthesis** | Web Audio API | Native W3C Standard | Procedural DSP graph, biquad filters, gain shaping, wave-shaping distortion, sub-millisecond scheduling |
| **Audio Library** | Tone.js | 15.1.22 | Web Audio convenience utilities and transport abstraction |
| **Realtime Visualizer** | HTML5 Canvas 2D | Native Browser API | 60 FPS fast Fourier transform (FFT) spectrum analyser with frequency bin smoothing |
| **Audio Capture / Export** | MediaRecorder API | Native Browser API | AudioBuffer capture, in-browser Blob conversion, lossless WebM/WAV recording export |
| **Interactive Confetti** | Canvas-Confetti | 1.9.4 | High-performance particle celebration effects upon rhythm game completion |
| **Backend Framework** | FastAPI | >= 0.115.0 | High-performance asynchronous REST API, OpenAPI/Swagger generation, auto-validation |
| **ASGI Web Server** | Uvicorn (Standard) | >= 0.34.0 | Asynchronous event-loop execution (uvloop + httptools) |
| **Data Validation & Schemas** | Pydantic v2 | >= 2.10.0 | Strict type coercion, serialization, request/response payload contracts |
| **Image Processing (Server)** | Pillow (PIL) | >= 10.0.0 | Base64 decode, spatial resizing, aspect ratio calculation, dominant RGB extraction |
| **Numerical Processing** | NumPy | >= 1.26.0 | Array manipulation, mathematical vector normalization, cosine similarity calculations |
| **HTTP Client (Async)** | HTTPX | >= 0.27.0 | Async external requests, integration testing, API benchmarking |
| **Backend Test Suite** | Pytest | >= 8.0.0 | Unit tests, endpoint integration tests, model validation tests |
| **Containerization** | Docker | Multi-Stage | Independent frontend (Node build -> Nginx/Node serve) and backend (Python slim) images |
| **Multi-Service Orchestration**| Docker Compose | v3.8 | Single-command local environment launch (`docker-compose up`) |
| **Deployment Platforms** | Railway / Nixpacks | Modern PaaS | Containerized microservice hosting with environment configuration |

---

## 🔬 3. Subsystem Deep-Dives

### 3.1 Procedural Acoustic Modeling & Web Audio DSP
Unlike applications that merely play pre-recorded static audio files, Echoes of India implements an **in-browser procedural physical modeling sound engine** via the native **Web Audio API**:

1. **Plucked Strings (*Tata Vadya*) — Karplus-Strong & Modal Synthesis**:
   - Fundamental frequency ($f_0$) is excited via shaped noise bursts or triangle-saw wave impulses.
   - Decaying feedback loops pass through low-pass biquad filters simulating the damping characteristics of silk, gut, or drawn brass/steel wire.
2. **The *Jivari* Effect (Non-Linear Buzz Dispersion)**:
   - Indian classical chordophones (Rudra Veena, Mayuri Veena, Tanpura) feature a wide, gently curved flat bridge (*Jivari* / *Jawari*).
   - As the string vibrates, its amplitude causes intermittent boundary contact with the flat bridge face.
   - In our engine, this is modeled via a custom `WaveShaperNode` non-linear transfer function combined with dynamic overtone frequency modulation (FM) and a high-Q peaking filter that injects characteristic buzzing harmonics.
3. **Double-Gourd (*Tumba*) Helmholtz Resonator Cavity**:
   - Simulates the hollow cavity air resonance of twin bottle gourds (*Lagenaria siceraria*).
   - Implemented via twin bandpass filters centered between 85 Hz and 130 Hz with calibrated resonance gain ($Q = 3.5$).
4. **Water-Damped Porcelain Idiophone (*Jal Tarang / Udaka Vadya*)**:
   - Each porcelain bowl is modeled as a struck bell chime: a steep initial transient attack followed by inharmonic modes ($1.0 f, 2.76 f, 5.4 f$).
   - Dynamic water-level sliders alter the mass loading, dampening high-frequency decay and shifting the fundamental frequency down microtonally.
5. **Double-Headed Barrel Drum (*Pakhawaj / Avanaddha Vadya*)**:
   - **Left Head (*Bayan*)**: Simulates moist wheat flour dough (*Aata*) loading for deep pitch-bend bass slides (frequency ramp down from 120 Hz to 65 Hz over 400 ms).
   - **Right Head (*Dayan*)**: Models iron-oxide/starch tuning paste (*Syahi*) producing rich harmonic overtones for classical bols (*Dha, Dhin, Ta, Na, Tit*).

---

### 3.2 Computer Vision & Morphological Classifier
The visual recognition pipeline identifies rare instruments from museum artifacts, temple bas-reliefs, and palm-leaf manuscripts using a multi-tiered organological classification pipeline:

1. **Geometric & Spatial Analysis**:
   - Ingests image data (file upload or camera snapshot) as base64.
   - Calculates spatial aspect ratio ($\text{width} / \text{height}$) to distinguish long tubular stick zithers (e.g., Rudra Veena, Kinnera: ratio $> 1.35$) from compact drums (Pakhawaj: ratio $\approx 0.9 - 1.2$) or vertical arched harps (Yazh).
2. **Dominant Color Histogramming**:
   - Samples color distribution across calibrated RGB color spaces to detect distinctive organological materials: aged terracotta/sandstone, gleaming brass (*Nagfani*), white marine conch calcium (*Shankha*), or painted peacock plumage (*Mayuri Veena*).
3. **Structured Organological Attribute Matching**:
   - Compares extracted visual features against a 13-instrument organological matrix in `instrument_attributes.json`.
   - Evaluates:
     - Resonator shape (spherical gourds, boat-hull, coconut shell, conical horn).
     - Resonator material (dried gourd, jackfruit wood, ceramic, bell metal, sea shell).
     - Neck category & string count (fretted tubular stem, unfretted spike, 7–24 strings).
     - Distinctive physical markers (peacock head, cobra hood flare, twin parallel flutes).
4. **Zero-Shot Centroid Embedding (Fallback & k-NN)**:
   - Text centroids projected across 512-dimensional semantic vectors for zero-shot text-image affinity scoring.
5. **Archival Ground Truth Verification (Active Learning Loop)**:
   - When a match falls below the confidence gate ($< 70\%$), the UI displays an archival verification prompt. User corrections and confirmed matches append into `confirmed_dataset.jsonl` to expand the open-access reference corpus.

---

### 3.3 Ancient Treatise Knowledge Engine (RAG)
Organological metadata is grounded in canonical Sanskrit, Tamil, and Prakrit musicological treatises:

- **Natya Shastra** (Bharata Muni, c. 200 BCE – 200 CE): Defines the seminal 4-fold instrument taxonomy (*Chaturvidha Vadya*):
  1. *Tata Vadya* (Chordophones / Stretched String Instruments)
  2. *Sushira Vadya* (Aerophones / Hollow Wind Instruments)
  3. *Avanaddha Vadya* (Membranophones / Covered Head Drums)
  4. *Ghana Vadya* (Idiophones / Solid Struck Resonators)
- **Sangita Ratnakara** (Sharngadeva, 13th Century CE): Detailed construction specifications of the Rudra Veena, Kinnera, and Jivari fretboards.
- **Silappadikaram** (Ilango Adigal, c. 2nd – 5th Century CE): Canonical Tamil Sangam epic documenting the 14-stringed boat-shaped *Yazh* harp and modal *Pan* tuning systems.
- **Kama Sutra** (Vatsyayana): Cites *Udaka Vadya* (water bowl chimes / Jal Tarang) as one of the 64 classical arts (*Chathusashti Kalas*).

---

### 3.4 Interactive Rhythm Engine & Sargam Mapping
- **4-Lane Falling Tiles Game**: Powered by a 60 FPS `requestAnimationFrame` render loop with hit-detection precision bands (Perfect: $\pm 45\text{ ms}$, Great: $\pm 90\text{ ms}$, Good: $\pm 140\text{ ms}$).
- **Indian Sargam Scale Mapping**: Tiles trigger procedural soundfont frequencies directly corresponding to traditional Indian Swaras:
  $$\text{Sa (Do)}, \text{Re (Re)}, \text{Ga (Mi)}, \text{Ma (Fa)}, \text{Pa (Sol)}, \text{Dha (La)}, \text{Ni (Ti)}$$
- **Dynamic Re-Tuning**: Any identified or selected instrument dynamically injects its specific acoustic timbre into the rhythm game, allowing users to hear historical instruments play classical compositions (Raga Bhupali, Yaman, Bilawal, Vande Mataram).

---

## 📡 4. REST API Endpoint Specifications

| Method | Route | Description | Request Payload | Response Model |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/instruments` | List all 13 instruments with optional query filters | Query: `family`, `status`, `search` | `List[Instrument]` |
| `GET` | `/api/v1/instruments/{id}` | Retrieve comprehensive organological profile | Path: `id` (e.g. `yazh`) | `Instrument` |
| `POST` | `/api/v1/vision/classify` | Classify instrument photo via organological morphology | `{ "image_data": "data:image/jpeg;base64,...", "forced_id": null }` | `VisionDetectionResponse` |
| `POST` | `/api/v1/vision/confirm` | Record ground-truth user confirmation | `{ "image_data_url": "...", "confirmed_id": "yazh" }` | `{ "status": "logged" }` |
| `POST` | `/api/v1/rag/query` | Retrieve treatise shlokas, citations, and commentary | `{ "query": "boat shaped silk string harp" }` | `RAGResponse` |
| `GET` | `/api/v1/rag/treatises` | List canonical Sanskrit & Tamil treatises | None | `List[TreatiseMetadata]` |
| `POST` | `/api/v1/audio/synthesize-params` | Fetch procedural DSP synthesis parameters | `{ "instrument_id": "rudra-veena" }` | `AcousticProfile` |
| `GET` | `/api/v1/songs` | List classical rhythm charts & sargam tracks | None | `List[SongSummary]` |
| `GET` | `/api/v1/songs/{id}` | Fetch full note sequence, lane timings, and bpm | Path: `id` (e.g. `raga-bhupali`) | `SongDetail` |
| `GET` | `/api/v1/archive/stats` | System metrics, extinction status, treatise counts | None | `ArchiveStats` |

---

## 🔒 5. Quality, Security & Standards Compliance

- **No Proprietary Cloud Lock-In**: The entire acoustic engine and morphological classifier run locally without mandatory paid third-party API keys.
- **Strict Input Validation**: Every request payload is verified against strict Pydantic v2 schemas; base64 images are sanitized and decoded safely.
- **Cross-Origin Resource Sharing (CORS)**: Configured in FastAPI for seamless local development and secure production origin binding.
- **Accessible & Touch-Optimized**: Full viewport responsiveness for mobile smartphones, desktop monitors, and museum kiosk touch displays.
