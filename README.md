# GeoWatch AI — Satellite GIS Monitoring System

> Government-grade geospatial intelligence platform for satellite-based land monitoring, forest encroachment detection, and environmental surveillance.

---

## Project Vision & Objectives

**Vision** — Build an open-source, AI-powered geospatial command center that enables forest departments, environmental agencies, and researchers to monitor land-use changes, detect forest encroachment in near-real-time, and make data-driven conservation decisions.

**Core Objectives**

| # | Objective |
|---|-----------|
| 1 | Provide a unified GIS dashboard consuming multiple satellite and governmental data sources |
| 2 | Detect forest encroachment using rule-based AI and ML models on multi-spectral imagery |
| 3 | Track vegetation health (NDVI) and land-use change over time with historical comparison |
| 4 | Integrate near-real-time alerts (fire hotspots, deforestation alerts, weather) |
| 5 | Generate automated risk assessments with color-coded severity levels |
| 6 | Serve as a reusable reference architecture for government environmental monitoring systems |

---

## Professional UI/UX Requirements

The interface follows **government command center** design principles:

| Principle | Implementation |
|-----------|---------------|
| **Dark theme** | Reduces eye strain during extended monitoring shifts |
| **Full-screen map** | Maximizes geospatial context — no content below the fold |
| **Persistent sidebar** | Analysis panel stays visible without obstructing the map |
| **Layer control** | Quick-switch between Satellite, Street, and Terrain views |
| **Risk legend** | Always-visible color legend (green/amber/red) for instant situational awareness |
| **Search + geocode** | Nominatim-powered location search with autocomplete |
| **Minimal chroma** | Data takes visual priority; UI chrome is subdued and translucent |
| **Responsive header** | LIVE indicator, user badge, and logout always accessible |

**Color System**

```
Low Risk    → #00CC66 (Green)
Medium Risk → #FF9900 (Amber/Orange)
High Risk   → #CC0000 (Red)

Primary UI  → #0066CC (Ocean Blue)
Secondary   → #00AA44 (Forest Green)
Background  → #1A1A2E → #16213E (Dark gradient)
Panels      → #0F3460 (Deep navy with blur)
```

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 19 + Vite 8 | SPA framework with fast HMR |
| **Maps** | React-Leaflet + Leaflet 1.9 | Interactive GIS rendering |
| **Tile Layers** | ESRI World Imagery, OSM, OpenTopoMap | Base map sources |
| **Geocoding** | Nominatim (OpenStreetMap) | Location search |
| **Routing** | React Router DOM v7 | Multi-page navigation |
| **Icons** | Lucide React | Consistent iconography |
| **Auth** | React Context API | Mock authentication (pluggable) |
| **Styling** | Inline styles + CSS variables | No external CSS framework — fully custom |
| **Linting** | ESLint 10 + React Hooks plugin | Code quality enforcement |
| **Real-time** | NASA FIRMS API, OpenWeatherMap API | Near-real-time data ingestion *(planned)* |

---

## System Modules & Features

### 1. Authentication Module
- Mock login (accepts any non-empty credentials)
- Guest access with one click
- State persisted in `localStorage`
- Route guards — protected routes redirect to `/login`

### 2. Command Center Dashboard
- Full-viewport GIS map with zero wasted space
- Toggleable sidebar (hamburger menu)
- LIVE status indicator in header
- Search bar with debounced Nominatim geocoding
- Layer switcher (Satellite / Street / Terrain)
- Risk legend overlay (always visible)

### 3. Interactive Map Module
- Click-to-analyze anywhere on the map
- Auto-placed marker with color coding:
  - **Green** — Normal / Low risk
  - **Red** — Encroachment detected / High risk
- Popup showing: coordinates, land type, vegetation %, risk level
- `flyTo` animation on search selection

### 4. Analysis & Risk Assessment Module
- **Land Classification** — Forest / Urban / Agriculture / Water
- **Vegetation Analysis** — Current density + green cover percentage
- **Change Detection** — Percentage change from historical baseline
- **Risk Level** — Three-tier color-coded assessment
- **Encroachment Alert** — Triggered when vegetation loss > 15%

### 5. Encroachment Detection Engine
```
IF land_type = "Forest"
  AND (vegetation_loss > 15% OR new_structures_detected)
THEN risk_level = "HIGH"
     trigger_alert = true
```

### 6. Data Layer Management
- **Satellite** — ESRI World Imagery tiles
- **Street** — OpenStreetMap tiles
- **Terrain** — OpenTopoMap tiles
- Extensible to WMS/WMTS and custom tile endpoints

---

## Real GIS Workflow

```
User clicks location on map
         │
         ▼
Nominatim reverse-geocode (lat/lng → place name)
         │
         ▼
Bounding-box classification → land type (Forest/Urban/Agriculture/Water)
         │
         ▼
Mock analysis engine → vegetation_current, vegetation_past, green_cover
         │
         ▼
Rule-based risk engine → LOW / MEDIUM / HIGH + encroachment flag
         │
         ▼
Sidebar renders: Land Type → Vegetation → Change → Risk → Alerts
```

With real data sources, this pipeline becomes:

```
Satellite scene ingested (Sentinel-2 / Landsat)
         │
         ▼
NDVI computation → vegetation density index
         │
         ▼
Change detection → compare with historical NDVI (12-month rolling)
         │
         ▼
Overlay layers → FSI forest boundaries + OSM roads + IBM mining leases
         │
         ▼
AI classifier → encroachment probability score
         │
         ▼
Alert generation → push notification + dashboard update
```

---

## AI Models

| Model | Use Case | Integration |
|-------|----------|-------------|
| **Random Forest / XGBoost** | Land cover classification from spectral bands | Server-side Python microservice |
| **U-Net / DeepLabV3** | Semantic segmentation of satellite imagery (forest vs non-forest) | TensorFlow / PyTorch inference API |
| **ResNet-50** | Change detection — binary classification (change / no change) | Pre-trained + fine-tuned on local data |
| **OpenCode DeepSeek V4 Flash Free** | Natural language query interface for the GIS dashboard | OpenCode Zen API (free tier) |
| **NDVI Formula** | `(NIR - Red) / (NIR + Red)` — vegetation health index | Computed client-side from spectral bands |

---

## Data Sources

### Primary Datasets

| Feature | Data Source | Link | Update Frequency |
|---------|-----------|------|-----------------|
| Satellite Imagery | Copernicus Sentinel-2 | https://dataspace.copernicus.eu | ~5 days |
| Historical Satellite Images | USGS Landsat | https://earthexplorer.usgs.gov | ~16 days |
| Forest Cover | Forest Survey of India (FSI) | https://fsi.nic.in | Annual |
| Indian GIS Layers | ISRO Bhuvan | https://bhuvan.nrsc.gov.in | Periodic |
| Fire Hotspots | NASA FIRMS | https://firms.modaps.eosdis.nasa.gov | Near real-time |
| Forest Loss Alerts | Global Forest Watch | https://www.globalforestwatch.org | Near real-time |
| Roads & Buildings | OpenStreetMap | https://www.openstreetmap.org | Community updated |
| India Administrative Boundaries | Data.gov.in | https://data.gov.in | Government updates |
| Administrative Boundaries | GeoBoundaries | https://www.geoboundaries.org | Periodic |
| Bharat Maps | Bharat Maps | https://bharatmaps.gov.in | Government updates |
| Weather | OpenWeatherMap API | https://openweathermap.org/api | Real-time |
| Weather (alternative) | WeatherAPI | https://www.weatherapi.com | Real-time |
| Elevation (DEM) | Copernicus DEM | https://dataspace.copernicus.eu | Static |
| Elevation (alternative) | NASA SRTM | https://earthexplorer.usgs.gov | Static |
| Water Bodies | HydroSHEDS | https://www.hydrosheds.org | Static |
| Protected Areas | Protected Planet (WDPA) | https://www.protectedplanet.net | Monthly |
| Mining Leases | Indian Bureau of Mines | https://ibm.gov.in | Government updates |

### Dataset-to-Feature Mapping

| Feature | Primary Data Source | Supporting Source |
|---------|-------------------|-------------------|
| **Encroachment Detection** | Sentinel-2 | FSI + OpenStreetMap |
| **Forest Fire Monitoring** | NASA FIRMS | OpenWeatherMap |
| **Forest Health (NDVI)** | Sentinel-2 | — |
| **Illegal Mining Detection** | Sentinel-2 | Indian Bureau of Mines |
| **Road Expansion Detection** | Sentinel-2 | OpenStreetMap |
| **Land Use Change** | Sentinel-2 | Landsat |
| **Historical Comparison** | Landsat | Sentinel-2 |
| **Forest Boundaries** | FSI | ISRO Bhuvan |
| **Risk Prediction** | Sentinel-2 | OpenWeatherMap + Historical Data |
| **Water Body Mapping** | HydroSHEDS | Sentinel-2 |
| **Elevation Analysis** | Copernicus DEM | NASA SRTM |
| **Administrative Zoning** | GeoBoundaries | Data.gov.in |
| **Protected Area Monitoring** | Protected Planet (WDPA) | Sentinel-2 |

---

## Live & Near-Real-Time Data Sources

| Source | Data | Latency | API |
|--------|------|---------|-----|
| NASA FIRMS | Fire hotspots (MODIS / VIIRS) | ~3 hours | REST API |
| Global Forest Watch | GLAD deforestation alerts | ~8 days | REST / WMS |
| OpenWeatherMap | Temperature, rainfall, wind | Real-time | REST API |
| WeatherAPI | Current & forecast weather | Real-time | REST API |
| Sentinel-2 (Copernicus) | Multi-spectral imagery | ~5 days | OpenEO / STAC API |
| Landsat (USGS) | Historical imagery | ~16 days | Earth Explorer API |

---

## Project Folder Structure

```
geowatch-ai/
├── index.html                  # SPA entry point
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite build configuration
├── eslint.config.js            # ESLint configuration
├── .gitignore                  # Version control exclusions
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── main.jsx                # React root + BrowserRouter + AuthProvider
│   ├── App.jsx                 # Route definitions (3 protected routes)
│   ├── index.css               # Global theme variables + base styles
│   ├── App.css                 # (reserved for future component styles)
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── pages/
│   │   ├── LoginPage.jsx       # Authentication screen
│   │   ├── InstructionsPage.jsx # System overview / onboarding
│   │   └── DashboardPage.jsx   # Main layout shell (header + content)
│   ├── components/
│   │   └── Dashboard/
│   │       ├── Dashboard.jsx   # Orchestrator — search, map, layers, legend
│   │       ├── MapView.jsx     # Leaflet interactive map with tile layers
│   │       └── SidebarPanel.jsx # Analysis & risk assessment panel
│   ├── context/
│   │   └── AuthContext.jsx     # Authentication state (Context API)
│   └── data/
│       └── mockGeoData.js      # Mock GeoJSON + analysis engine
```

---

## Database Schema (Planned)

```sql
-- Users & authentication
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) CHECK (role IN ('admin', 'analyst', 'viewer')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Analyzed locations
CREATE TABLE analysis_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    latitude DECIMAL(10,7) NOT NULL,
    longitude DECIMAL(10,7) NOT NULL,
    land_type VARCHAR(50),
    vegetation_current DECIMAL(5,2),
    vegetation_past DECIMAL(5,2),
    green_cover_percentage DECIMAL(5,2),
    risk_level VARCHAR(10) CHECK (risk_level IN ('LOW', 'MEDIUM', 'HIGH')),
    encroachment_detected BOOLEAN DEFAULT FALSE,
    analysis_date TIMESTAMPTZ DEFAULT NOW()
);

-- Satellite scenes cache
CREATE TABLE satellite_scenes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source VARCHAR(50) NOT NULL,             -- 'sentinel-2', 'landsat'
    scene_id VARCHAR(255) UNIQUE NOT NULL,
    bounding_box GEOMETRY(POLYGON, 4326),
    cloud_cover DECIMAL(5,2),
    acquisition_date DATE NOT NULL,
    ndvi_raster_url TEXT,
    processed_at TIMESTAMPTZ DEFAULT NOW()
);

-- Alerts
CREATE TABLE alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type VARCHAR(50) NOT NULL,               -- 'encroachment', 'fire', 'mining'
    severity VARCHAR(10) CHECK (severity IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
    location GEOMETRY(POINT, 4326),
    description TEXT,
    source VARCHAR(100),                     -- 'nasa_firms', 'gfw', 'sentinel'
    detected_at TIMESTAMPTZ DEFAULT NOW(),
    resolved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- GeoJSON feature cache
CREATE TABLE geojson_layers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    source VARCHAR(100),
    feature_collection JSONB NOT NULL,
    last_updated TIMESTAMPTZ DEFAULT NOW()
);
```

---

## API Architecture (Planned)

```
┌──────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  React SPA   │────▶│  API Gateway      │────▶│  Microservices  │
│  (Frontend)  │     │  (Fastify/Express)│     │  (Python/Node)  │
└──────────────┘     └──────────────────┘     └─────────────────┘
       │                      │                        │
       │                      ├── /api/auth            ├── NDVI Processor
       │                      ├── /api/analyze         ├── Change Detector
       │                      ├── /api/scenes          ├── Encroachment AI
       │                      ├── /api/alerts          ├── FIRMS Ingestion
       │                      └── /api/layers          └── Weather Proxy
       │
       ▼
┌──────────────┐     ┌──────────────────┐
│  Tile Servers│     │  PostgreSQL +     │
│  (ESRI/OSM)  │     │  PostGIS + Redis  │
└──────────────┘     └──────────────────┘
```

**Endpoints**

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Authenticate user |
| POST | `/api/auth/register` | Create new user |
| GET | `/api/analyze?lat=&lng=` | Run full analysis on coordinates |
| GET | `/api/scenes?bbox=&from=&to=` | Query satellite scenes by bounding box |
| GET | `/api/alerts?severity=&since=` | Get active alerts |
| GET | `/api/layers/:name` | Get GeoJSON layer data |
| POST | `/api/ingest/firms` | Trigger NASA FIRMS data ingestion |

---

## Deployment

| Environment | Target | Method |
|-------------|--------|--------|
| **Development** | Local | `npm run dev` (Vite dev server) |
| **Staging** | Docker + Linux VM | Docker Compose (frontend + API + DB) |
| **Production** | Cloud (AWS/GCP/Azure) | Containerized — ECS / GKE / AKS |
| **Static Build** | CDN | `npm run build` → `dist/` → S3/Cloudflare |

**Build & Run**
```bash
npm install       # Install dependencies
npm run dev       # Development server (localhost:5173)
npm run build     # Production build → dist/
npm run preview   # Preview production build locally
npm run lint      # ESLint code quality check
```

---

## Future Scope

| Feature | Description | Priority |
|---------|-------------|----------|
| **NDVI Computation** | Real NDVI from Sentinel-2 spectral bands (not mock data) | High |
| **ML Encroachment Model** | Train U-Net/ResNet on labeled Indian forest datasets | High |
| **NASA FIRMS Integration** | Live fire hotspot overlay with auto-refresh | High |
| **Weather Overlay** | Real-time temperature, rainfall, wind from OpenWeatherMap | Medium |
| **Time-Slider** | Drag through historical satellite imagery (2022–2025) | Medium |
| **Report Generation** | PDF export of analysis with maps and charts | Medium |
| **Multi-User Roles** | Admin / Analyst / Viewer with permissions | Medium |
| **PostGIS + Postgres** | Persistent spatial database for analysis records | Medium |
| **Bharat Maps WMS** | Indian government base map layer integration | Low |
| **Mobile App** | React Native field reporting for forest guards | Low |
| **Slack/Email Alerts** | Automated notifications for HIGH/CRITICAL encroachment | Low |

---

## License

MIT License — Built for forest conservation and environmental monitoring.

---

## Data Attribution

This project references the following data sources. All trademarks and data rights belong to their respective owners:

- Copernicus Sentinel-2 data — European Union's Copernicus Programme
- Landsat — US Geological Survey (USGS)
- Forest Survey of India — Ministry of Environment, Forest and Climate Change
- NASA FIRMS — NASA / University of Maryland
- Global Forest Watch — World Resources Institute
- OpenStreetMap — OpenStreetMap contributors (ODbL)
- OpenWeatherMap — OpenWeather Ltd
- Protected Planet — UNEP-WCMC / IUCN
