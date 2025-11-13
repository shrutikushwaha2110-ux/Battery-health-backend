# 📊 Dashboard Architecture & Data Flow

## Complete Dashboard Layout

```
╔════════════════════════════════════════════════════════════════╗
║                    BATTERY HEALTH DASHBOARD                   ║
║                    (Enhanced with Live Data)                  ║
╚════════════════════════════════════════════════════════════════╝

┌─ SECTION 1: HEADER ──────────────────────────────────────────┐
│                                                                │
│  Battery Health Dashboard          [Refresh Button]           │
│  Real-time monitoring and analysis                            │
│                                                                │
└────────────────────────────────────────────────────────────────┘

┌─ SECTION 2: CELL SELECTOR ───────────────────────────────────┐
│                                                                │
│  [CELL001] [CELL002] [+ Add Cell]                            │
│                                                                │
└────────────────────────────────────────────────────────────────┘

┌─ SECTION 3: REAL-TIME STATS (4 Cards) ──────────────────────┐
│                                                                │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌────────────┐ │
│  │  Voltage   │ │ Temp.      │ │   Cycles   │ │  Pack ID   │ │
│  │  3.45V ⚡  │ │ 45.2°C 🌡️  │ │   1005 ⚙️   │ │ PACK001 📦 │ │
│  │ Normal  ✅ │ │ Normal  ✅ │ │ Normal  ✅ │ │ Active  ✅ │ │
│  └────────────┘ └────────────┘ └────────────┘ └────────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘

┌─ SECTION 4: LIVE GRAPHS (NEW!) ──────────────────────────────┐
│                                                                │
│  ┌──────────────────────────┐ ┌──────────────────────────┐   │
│  │ 🔵 LIVE Voltage Trend    │ │ 🔵 LIVE Temperature     │   │
│  │ [_____________________]  │ │ [_____________________]  │   │
│  │     Live Line Chart      │ │     Live Line Chart      │   │
│  │ Latest: 3.45V            │ │ Latest: 45.2°C           │   │
│  │ Min: 2.9V | Max: 3.5V    │ │ Min: 40°C | Max: 52°C    │   │
│  │ Points: 45 📊            │ │ Points: 45 📊            │   │
│  └──────────────────────────┘ └──────────────────────────┘   │
│                                                                │
└────────────────────────────────────────────────────────────────┘

┌─ SECTION 5: LIVE DATA TABLE (NEW!) ──────────────────────────┐
│  LIVE Real-Time Data 🔵                                        │
│  ┌──────┬────────┬──────────────┬────────┬────────┬────────┐  │
│  │ Time │Voltage │Volt. Status  │  Temp  │ Cycles │ Status │  │
│  ├──────┼────────┼──────────────┼────────┼────────┼────────┤  │
│  │14:23 │3.45V✓  │🟢 Balanced   │45.2°C  │ 1005   │Normal  │  │
│  │14:22 │3.42V✓  │🟢 Balanced   │45.0°C  │ 1005   │Normal  │  │
│  │14:21 │2.85V✗  │🔴 Volt.Drop  │44.8°C  │ 1005   │⚠️ Warn│  │
│  │14:20 │3.48V✓  │🟢 Balanced   │44.5°C  │ 1005   │Normal  │  │
│  │14:19 │3.50V✓  │🟢 Balanced   │44.0°C  │ 1005   │Normal  │  │
│  │...   │  ...   │     ...      │  ...   │  ...   │  ...   │  │
│  └──────┴────────┴──────────────┴────────┴────────┴────────┘  │
│  🟢 Green: Balanced | 🔴 Red: Voltage Drop                     │
└────────────────────────────────────────────────────────────────┘

┌─ SECTION 6: VOLTAGE STATUS TABLE (NEW!) ─────────────────────┐
│  Voltage Status & Analysis                                    │
│                                                                │
│  Stats: Avg: 3.43V | Min: 2.9V | Max: 3.5V | Drops: 3        │
│                                                                │
│  ┌──────┬────────┬──────────────┬────────┬──────────────┐    │
│  │ Time │Voltage │   Status     │ Health │  Alert Level │    │
│  ├──────┼────────┼──────────────┼────────┼──────────────┤    │
│  │14:23 │3.45V   │🟢 Balanced   │ Good   │   Normal     │    │
│  │14:21 │2.85V   │🔴 Volt.Drop  │  Low   │   ⚠️ Warning  │    │
│  │14:19 │3.50V   │🟢 Balanced   │ Good   │   Normal     │    │
│  │14:17 │2.75V   │🔴 Volt.Drop  │  Low   │   ⚠️ Warning  │    │
│  │14:15 │3.48V   │🟢 Balanced   │ Good   │   Normal     │    │
│  │...   │  ...   │     ...      │  ...   │     ...      │    │
│  └──────┴────────┴──────────────┴────────┴──────────────┘    │
│  🟢 Green: ≥2.8V | 🔴 Red: 2.5-2.8V | 🔴🔴: <2.5V          │
└────────────────────────────────────────────────────────────────┘

┌─ SECTION 7: TEMPERATURE TREND TABLE (NEW!) ───────────────────┐
│  Temperature Trend & Live Data 🌡️ 🔵 LIVE                   │
│                                                                │
│  Stats: Avg: 44.5°C | Min: 40°C | Max: 52°C | High: 2       │
│                                                                │
│  ┌──────┬────────┬────────┬────────┬──────────────┐          │
│  │ Time │  Temp  │ Trend  │ Status │ Alert Level  │          │
│  ├──────┼────────┼────────┼────────┼──────────────┤          │
│  │14:23 │45.2°C  │↓ Down  │ Normal │   Normal     │          │
│  │14:21 │46.0°C  │↑ Rise  │ Normal │   Normal     │          │
│  │14:19 │44.8°C  │↓ Down  │ Normal │   Normal     │          │
│  │14:17 │52.3°C  │↑ Rise  │ ⚠️ High │  🟠 Warning   │          │
│  │14:15 │51.5°C  │↑ Rise  │ ⚠️ High │  🟠 Warning   │          │
│  │...   │  ...   │  ...   │  ...   │     ...      │          │
│  └──────┴────────┴────────┴────────┴──────────────┘          │
│  🟢 <50°C: Green | 🟠 50-60°C: Orange | 🔴 >60°C: Red       │
└────────────────────────────────────────────────────────────────┘

┌─ SECTION 8: ANOMALIES ───────────────────────────────────────┐
│  (Only shown if anomalies detected)                           │
│  ✅ No anomalies detected in the last 24 hours              │
└────────────────────────────────────────────────────────────────┘
```

## Data Flow Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Backend API Server                     │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  Telemetry Endpoints:                              │   │
│  │  - GET /api/telemetry/cell/{id}                   │   │
│  │  - GET /api/telemetry/trends/{id}                 │   │
│  │  - GET /api/telemetry/anomalies/{id}              │   │
│  └─────────────────────────────────────────────────────┘   │
└────────────────────┬────────────────────────────────────────┘
                     │ Every 5 seconds
                     ▼
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend                           │
│  ┌────────────────────────────────────────────────────┐    │
│  │           DashboardPage Component                  │    │
│  │                                                    │    │
│  │  State:                                            │    │
│  │  - telemetryData (array of readings)              │    │
│  │  - trendsData (trends over time)                  │    │
│  │  - anomalies (detected issues)                    │    │
│  │                                                    │    │
│  │  useEffect: Fetch data every 5 seconds            │    │
│  └─────────────────┬──────────────────────────────────┘    │
│                    │                                        │
│       ┌────────────┼────────────────────────┐              │
│       │            │                        │              │
│       ▼            ▼                        ▼              │
│  ┌─────────┐  ┌────────────┐  ┌──────────────────┐        │
│  │LiveGraph│  │LiveData    │  │VoltageStatus     │        │
│  │         │  │Table       │  │Table             │        │
│  │Voltage  │  │            │  │                  │        │
│  │Graph    │  │Real-time   │  │Analysis with     │        │
│  │         │  │display     │  │RED/GREEN         │        │
│  │Temp.    │  │            │  │                  │        │
│  │Graph    │  │Latest 10   │  │Latest 15         │        │
│  │         │  │rows        │  │rows              │        │
│  └─────────┘  └────────────┘  └──────────────────┘        │
│       │            │                        │              │
│       │            │                        │              │
│       └────────────┼────────────────────┬───┘              │
│                    │                    │                  │
│                    ▼                    ▼                  │
│            ┌──────────────────┐  ┌──────────────────┐     │
│            │Temperature       │  │All Components    │     │
│            │Trend Table       │  │Share:            │     │
│            │                  │  │- Same telemetry  │     │
│            │Analysis with     │  │- Auto-refresh    │     │
│            │Trends (↑/↓)      │  │- Color coding    │     │
│            │                  │  │- Statistics      │     │
│            │Latest 15         │  │- Status badges   │     │
│            │rows              │  │                  │     │
│            └──────────────────┘  └──────────────────┘     │
│                                                            │
└─────────────────────────────────────────────────────────────┘
                     │
                     ▼
        ┌────────────────────────────┐
        │   Browser Display          │
        │   (Rendered Components)    │
        │   - Charts & Tables        │
        │   - Color-coded Data       │
        │   - Live Indicators        │
        │   - Statistics             │
        └────────────────────────────┘
```

## Component Hierarchy

```
DashboardPage
│
├── Header
│   └── Title + Refresh Button
│
├── Cell Selector
│   └── [CELL001] [CELL002] [+ Add]
│
├── Stats Cards (4)
│   ├── Voltage Card
│   ├── Temperature Card
│   ├── Charge Cycles Card
│   └── Pack ID Card
│
├── Live Graphs Container
│   ├── LiveGraph (Voltage)
│   │   └── LineChart Component
│   └── LiveGraph (Temperature)
│       └── LineChart Component
│
├── LiveDataTable
│   └── Table with Real-time Data
│
├── VoltageStatusTable
│   ├── Statistics Cards
│   └── Table with Analysis
│
├── TemperatureTrendTable
│   ├── Statistics Cards
│   └── Table with Trends
│
└── Anomalies Section
    └── Alert Cards (if any)
```

## Update & Refresh Cycle

```
Start Application
│
▼
┌─────────────────────────────────────────┐
│ Initial Load (DashboardPage mounted)    │
│ - fetchTelemetry()                      │
│ - fetchTrends()                         │
│ - fetchAnomalies()                      │
└──────────────────┬──────────────────────┘
                   │
                   ▼
         ┌─────────────────────┐
         │ Data Fetched        │
         │ State Updated       │
         └──────────────┬──────┘
                        │
                        ▼
         ┌─────────────────────────────┐
         │ Pass Data to Components     │
         │ - LiveGraph                 │
         │ - LiveDataTable             │
         │ - VoltageStatusTable        │
         │ - TemperatureTrendTable     │
         └──────────────┬──────────────┘
                        │
                        ▼
         ┌─────────────────────────────┐
         │ Components Render & Display │
         │ - Data auto-sorts           │
         │ - Colors apply              │
         │ - Stats calculate           │
         └──────────────┬──────────────┘
                        │
         ┌──────────────┴─────────────────┐
         │ Wait 5 seconds (setInterval)   │
         │ Every 5 seconds: Re-fetch all  │
         └──────────────┬─────────────────┘
                        │
                        └──────── LOOP BACK
                           (Repeat every 5 sec)
```

## Color Coding System

```
VOLTAGE COLORS:
┌─────────────────────────────────────┐
│ GREEN TEXT                          │
│ Value ≥ 2.8V                        │
│ Status: ✅ Balanced                 │
│ Indicator: 🟢 GREEN ROW             │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ RED TEXT                            │
│ Value 2.5-2.8V                      │
│ Status: ⚠️ Voltage Drop             │
│ Indicator: 🔴 RED ROW               │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ DARK RED TEXT                       │
│ Value < 2.5V                        │
│ Status: 🚨 CRITICAL                 │
│ Indicator: 🔴🔴 DARK RED ROW       │
└─────────────────────────────────────┘

TEMPERATURE COLORS:
┌─────────────────────────────────────┐
│ GREEN TEXT                          │
│ Value < 50°C                        │
│ Status: ✅ Normal                   │
│ Indicator: 🟢 GREEN ROW             │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ ORANGE TEXT                         │
│ Value 50-60°C                       │
│ Status: ⚠️ Warning                  │
│ Indicator: 🟠 ORANGE ROW            │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ RED TEXT                            │
│ Value > 60°C                        │
│ Status: 🚨 CRITICAL                 │
│ Indicator: 🔴 RED ROW               │
└─────────────────────────────────────┘
```

## Key Metrics Calculation

```
LIVE GRAPHS:
- Display last 50 data points
- Auto-sort by timestamp
- Animate LIVE indicator
- Show latest value
- Calculate Min/Max

LIVE DATA TABLE:
- Show 10 most recent records
- Sort by timestamp (newest first)
- Color code voltage
- Highlight first row (latest)
- Calculate statistics

VOLTAGE TABLE:
- Show 15 most recent records
- Calculate: Avg, Min, Max
- Count voltage drops
- Highlight by status
- Determine health level

TEMPERATURE TABLE:
- Show 15 most recent records
- Calculate: Avg, Min, Max
- Count high temperature events
- Show trend direction
- Color code by severity
```

## Performance Optimization

```
Data Points: 50 max per graph
├── Reduces rendering load
├── Keeps UI responsive
└── Still shows good trends

Table Rows: 10-15 max
├── Fast scrolling
├── Quick data scanning
└── Mobile friendly

Update Frequency: 5 seconds
├── Balanced update/load ratio
├── Real-time feel maintained
└── Server not overwhelmed

Sorting: Client-side
├── Instant response
├── No API calls needed
└── Smooth transitions
```

This architecture ensures optimal performance while maintaining real-time updates! ✨
