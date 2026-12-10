# RESQSWARM AI

> **Transform Disaster Information into Intelligent Emergency Action.**
> An autonomous multi-agent emergency response and humanitarian supply-chain logistics command platform.

---

## 1. Problem Statement

During large-scale natural disasters (floods, cyclones, earthquakes, landslides, wildfires, severe storms), emergency operations centres face fragmented information across weather reports, hospital capacity updates, damaged road networks, warehouse stock levels, and vehicle fleets. Manual coordination across disconnected spreadsheets and radio channels slows critical relief delivery, causes warehouse stockouts or misallocations, risks double-booking vehicles, and sends convoys onto submerged or blocked roads.

## 2. Problem Analysis

Key operational bottlenecks in disaster supply-chain management:

1. **Fragmented Situational Awareness**: Meteorological hazards, affected population density, and medical surge reports arrive separately from logistics readiness data.
2. **Opaque Resource Allocation**: Operators need immediate clarity on *which* depot should supply *which* zone when multiple warehouses have partial stock or critical shortages.
3. **Dynamic Corridor Disruptions**: Bridges submerge and coastal roads close mid-response; routes must adapt dynamically to vehicle weight limits and road blockages.
4. **Fleet Double-Allocation Risk**: Uncoordinated dispatchers can assign the same ambulance or relief truck to overlapping missions.
5. **Accountability & Human Safety**: Autonomous AI recommendations must never blindly dispatch physical assets without transparent reasoning and human commander sign-off.

## 3. Proposed Solution

**RESQSWARM AI** is an enterprise-grade, centralised emergency command and control platform powered by a **6-agent autonomous workflow** with a mandatory **human-in-the-loop mission approval gate**:

- **Real-time Operational Command Center**: Consolidated KPIs, interactive Leaflet geospatial theater, critical alert feed, and supply-demand telemetry.
- **6 Specialized Python Agents**: Sequential and explainable orchestration covering Disaster Intelligence, Emergency Priority, Resource Management, Logistics, Route Intelligence, and Command Coordination.
- **Explainable Allocation & Routing Engines**: Composite depot scoring + weighted Dijkstra road-graph optimization avoiding blocked segments and weight-restricted bridges.
- **Human-Gated Mission Control**: All swarm-generated missions stage in `Awaiting Approval` with full decision rationale until a Duty Commander approves or rejects dispatch.
- **Honest Simulation Fallback**: When live Google Gemini, Google Maps, or Firestore credentials are omitted, every subsystem operates transparently in clearly labelled **Simulation / Deterministic Mode**.

---

## 4. System Architecture

```mermaid
flowchart LR
    UI["React + TypeScript + Tailwind + Leaflet UI"] -->|"REST JSON /api/v1"| API["FastAPI Backend (Single Cloud Run Service)"]
    API --> ORCH["Swarm Orchestrator (10-Step Workflow)"]
    ORCH --> A1["1. Disaster Intelligence"]
    ORCH --> A2["2. Emergency Priority"]
    ORCH --> A3["3. Resource Management"]
    ORCH --> A4["4. Logistics Agent"]
    ORCH --> A5["5. Route Intelligence"]
    ORCH --> A6["6. Command Coordination"]
    A6 -->|"Structured JSON (Optional)"| GEMINI["Google Gemini API"]
    A5 -->|"Distance Verification (Optional)"| GMAPS["Google Maps Platform"]
    API --> REPO["State Repository + Optional Firestore"]
```

## 5. Multi-Agent Architecture

| Step | Agent | Role & Responsibilities | Structured Output |
| :--- | :--- | :--- | :--- |
| **1** | **Disaster Intelligence Agent** | Analyses disaster reports, weather telemetry, affected zones, and road blockages | Severity index, weather hazard index, affected population |
| **2** | **Emergency Priority Agent** | Scores zones (40% severity, 25% population, 25% medical surge, 10% road isolation) | Ranked priority queue (`priority_score`, `priority_rank`) |
| **3** | **Resource Management Agent** | Audits depot stock across 8 supply categories, detects shortages, scores warehouses | Explainable `AllocationDecision` + unmet shortage flags |
| **4** | **Logistics Agent** | Matches vehicle type & capacity to cargo, enforces single-mission lock | Conflict-free vehicle assignments |
| **5** | **Route Intelligence Agent** | Runs weighted Dijkstra avoiding blocked roads & weight limits | Selected optimal corridor + backup alternatives |
| **6** | **Command Coordination Agent** | Synthesizes all upstream outputs, resolves conflicts (via Gemini or deterministic mode) | Staged `Awaiting Approval` missions + decision explanations |

Each agent exposes live lifecycle states (`Idle`, `Analysing`, `Processing`, `Completed`, `Failed`), structured input/output inspection, duration telemetry, and real-time execution logs.

---

## 6. Technology Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React, Recharts, React Router, Leaflet
- **Backend**: Python 3.12+/3.14, FastAPI, Pydantic v2, Uvicorn, HTTPX
- **AI & Google Cloud**: Google GenAI SDK (`google-genai`), optional Google Maps Distance Matrix, optional Google Cloud Firestore, single-container Google Cloud Run deployment
- **Testing**: Pytest (unit + FastAPI integration), Vitest (frontend utilities)

## 7. Core Features

1. **Command Center Dashboard**: 8 live KPIs, interactive Leaflet map (disasters, zones, hospitals, shelters, distribution centers, warehouses, vehicles, blocked corridors, active routes), alerts, swarm monitor, mission quick-approval, and supply vs demand chart.
2. **Disaster Intelligence**: Multi-disaster monitor with weather telemetry and manual disaster scenario creator.
3. **Live Operations**: Split tactical map + active convoy tracker + auto-simulation / step-tick progression.
4. **AI Agent Network**: Interactive 6-node pipeline topology, live execution logs, and structured I/O inspector.
5. **Resource Inventory**: 4-depot x 8-category supply matrix, threshold shortage detection, and interactive allocation scoring simulator.
6. **Fleet Management**: 10-vehicle fleet across 5 vehicle classes with anti-double-allocation lock.
7. **Route Intelligence**: Interactive Dijkstra route optimizer with alternative corridors and live road blockage toggle.
8. **Emergency Missions**: Full 8-status mission lifecycle (`Pending` through `Delivered`/`Failed`) with human commander review modal.
9. **Analytics & Reports**: Recharts dashboards (calculated-estimate demand forecast, warehouse utilization, severity distribution, shortages) + JSON export.
10. **AI Command Assistant (`Ctrl+K`)**: Natural-language command drawer invoking backend agents with grounded explanations.

## 8. Screenshots Section

> _Add captured UI screenshots before hackathon submission:_
> - `docs/screenshots/command-center.png` — Central Command Dashboard & Tactical Map
> - `docs/screenshots/agent-network.png` — 6-Agent Swarm Topology & Structured I/O Inspector
> - `docs/screenshots/route-intelligence.png` — Route Optimizer Avoiding Blocked Flood Corridors
> - `docs/screenshots/missions-approval.png` — Human-in-the-Loop Mission Review Modal

---

## 9. Installation Instructions

### Prerequisites
- Python 3.12+
- Node.js 20+ and npm

### Local Development Setup

1. **Backend Setup**:
   ```bash
   cd backend
   python -m venv .venv
   # Windows PowerShell: .\.venv\Scripts\Activate.ps1
   # Linux/macOS: source .venv/bin/activate
   pip install -r requirements.txt
   uvicorn app.main:app --reload --port 8080
   ```

2. **Frontend Setup** (in a second terminal):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Open `http://localhost:5173` (Vite proxies `/api/*` and `/health` to `http://127.0.0.1:8080`).

3. **Production Single-Server Mode Locally**:
   ```bash
   cd frontend && npm run build
   cd ../backend && uvicorn app.main:app --host 0.0.0.0 --port 8080
   ```
   Open `http://localhost:8080` to serve both API and built React bundle from FastAPI.

---

## 10. Environment Variables Documentation

Copy `.env.example` to `.env` (never commit `.env`):

| Variable | Required | Default | Purpose |
| :--- | :--- | :--- | :--- |
| `APP_ENV` | No | `development` | Runtime environment label |
| `PORT` | No | `8080` | HTTP listen port (injected automatically by Cloud Run) |
| `CORS_ORIGINS` | No | `http://localhost:5173,http://localhost:8080` | Allowed CORS origins |
| `GEMINI_API_KEY` | Optional | `""` | Server-side Google Gemini API key (falls back to deterministic mode if unset) |
| `GEMINI_MODEL` | No | `gemini-2.5-flash` | Gemini model identifier |
| `GOOGLE_MAPS_API_KEY` | Optional | `""` | Server-side Google Maps Distance Matrix key (falls back to simulated graph if unset) |
| `USE_FIRESTORE` | No | `false` | Enable best-effort Firestore persistence |
| `GCP_PROJECT_ID` | Optional | `""` | Google Cloud project ID for Firestore |

---

## 11. API Documentation

Interactive Swagger/OpenAPI docs are served at `/docs` when running the backend. Key endpoints:

- `GET /health` & `GET /api/v1/health` — Service health check
- `GET /api/v1/system/status` — Active AI/Maps/Firestore capability flags (never exposes secrets)
- `GET /api/v1/dashboard/summary` — Consolidated KPIs and all operational entities
- `GET /api/v1/disasters`, `POST /api/v1/disasters` — List or create disaster scenarios
- `GET /api/v1/warehouses`, `POST /api/v1/warehouses/allocate` — Depot inventory & explainable allocation scoring
- `GET /api/v1/fleet` — Vehicle fleet readiness & mission locks
- `GET /api/v1/routes/network`, `POST /api/v1/routes/optimize`, `PATCH /api/v1/routes/segments/{id}/toggle-block` — Road graph, optimization & blockage toggle
- `GET /api/v1/missions`, `POST /api/v1/missions`, `POST /api/v1/missions/{id}/approve`, `PATCH /api/v1/missions/{id}/status` — Mission lifecycle & human approval
- `GET /api/v1/swarm/state`, `POST /api/v1/swarm/run` — 6-agent state, logs & workflow execution
- `POST /api/v1/simulation/tick`, `POST /api/v1/simulation/reset` — Convoy progression & baseline reset
- `GET /api/v1/analytics` — Operational analytics & calculated-estimate demand forecast
- `POST /api/v1/assistant/command` — Natural-language AI Command Assistant

---

## 12. Testing Instructions

### Backend Tests (Unit + FastAPI Integration)
```bash
cd backend
pytest -v
```

### Frontend Tests & Typecheck
```bash
cd frontend
npm test
npm run build
```

---

## 13. Google Cloud Run Deployment Instructions

RESQSWARM AI is packaged as a single-service multi-stage `Dockerfile` (React build + FastAPI runtime) ready for Google Cloud Run.

### Option A: Deploy directly from source with Cloud Build & Cloud Run
```bash
export PROJECT_ID="your-gcp-project-id"
export REGION="asia-south1"

gcloud config set project $PROJECT_ID

# Enable required APIs
gcloud services enable run.googleapis.com cloudbuild.googleapis.com secretmanager.googleapis.com

# Optional: store GEMINI_API_KEY in Secret Manager
printf "YOUR_GEMINI_KEY" | gcloud secrets create resqswarm-gemini-key --data-file=-

# Build and deploy single Cloud Run service
gcloud run deploy resqswarm-ai \
  --source . \
  --region $REGION \
  --platform managed \
  --allow-unauthenticated \
  --port 8080 \
  --memory 1Gi \
  --cpu 1 \
  --set-env-vars "APP_ENV=production" \
  --set-secrets "GEMINI_API_KEY=resqswarm-gemini-key:latest"
```

### Option B: Local Docker Verification
```bash
docker build -t resqswarm-ai .
docker run -p 8080:8080 -e PORT=8080 resqswarm-ai
```

---

## 14. Limitations and Simulation Details

- **Simulated Telemetry**: Disaster impact counts, hospital/shelter occupancy, warehouse stock, road closures, and vehicle GPS movements are realistic demonstration datasets tagged `data_source: "simulation"`.
- **Fallback AI & Routing**: Without `GEMINI_API_KEY` or `GOOGLE_MAPS_API_KEY`, the Command Coordination Agent, AI Assistant, and Route Intelligence Engine run transparently in deterministic/graph simulation mode.
- **Forecasting Methodology**: Demand projections (`T+4h` to `T+12h`) in Analytics are statistical weighted moving-trend calculations (`calculated_estimate`), not live meteorological predictions.
- **Safety Gate**: No vehicle is dispatched autonomously without explicit operator approval.

## 15. Future Improvements

- Live ingestion of IMD/NOAA weather alerts, CAP feeds, and OpenStreetMap Overpass road closures.
- WebSocket push telemetry for multi-operator command rooms with role-based access control (RBAC).
- Multi-hop split-load routing across multiple depots when a single warehouse faces a partial shortage.
- Real-time GPS transponder ingestion via Pub/Sub and Cloud Run workers.
