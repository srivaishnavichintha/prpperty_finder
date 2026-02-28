Real Estate Property Finder (Geospatial & Mapbox)
A production-ready geospatial property search application built with Vite, React, and Mapbox GL JS. This platform features advanced radius-based filtering, polygon boundary searching, and a fully Dockerized integration testing suite.

🚀 Deployment & Testing (Docker)
This project is fully containerized. Running the following command will launch the React application and immediately trigger the Puppeteer integration test suite.

Configure Environment:
Create a .env file in the root directory:

Plaintext
MAPBOX_ACCESS_TOKEN=pk.test.mock-token-for-testing-purposes
Build and Run:

Bash
docker-compose up --build
Access the Platform:

Frontend: http://localhost:3006

Test Reports: Generated automatically in the /test-results directory.

🛠️ Technical Implementation
1. Geospatial Engine (Requirement 13 & 14)
The application uses a custom-built utility engine (src/utils/geospatial.js) to handle complex map queries without external API overhead:

Radius Filtering: Implemented via the Haversine Formula to calculate real-world distance (km) between property coordinates and the map center.

Boundary Filtering: Implemented via a Ray-Casting Algorithm to detect if property coordinates reside within a user-drawn Mapbox polygon.

2. State Persistence (Requirement 16)
Users can save their specific search parameters (filters, map zoom, and center). These are serialized and stored in localStorage, allowing for instant state restoration upon returning to the platform.

3. Automated Quality Assurance (Requirement 11)
The project includes a secondary Docker container (puppeteer-integration-tests) that executes a multi-file test suite. It verifies:

Marker rendering and interactivity.

Filtering accuracy (Price, Bedrooms, Radius).

Navigation and detail page routing.

📂 Project Structure
Plaintext
├── src/
│   ├── components/       # Map, SearchPanel, and Property UI
│   ├── data/             # Mock dataset (30+ properties)
│   ├── utils/            # Geospatial math (Haversine/Ray-Casting)
│   └── App.jsx           # State & Routing logic
├── tests/                # Puppeteer integration test files
├── scripts/              # JSON summary generation scripts
├── test-results/         # Target for test report output
├── Dockerfile            # App environment
└── Dockerfile.test       # Headless Chrome/Puppeteer environment
✅ Compliance Checklist
[x] Requirement 3: 30+ properties across SF, LA, and NY.

[x] Requirement 11: Automated JSON report generation.

[x] Requirement 14: Polygon boundary search logic.

[x] Requirement 17: Dynamic distance calculation on details page.