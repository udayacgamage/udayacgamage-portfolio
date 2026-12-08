export const projectPath = "/projects/netsphere";
export const repoUrl = "https://github.com/udayacgamage/NetSphere";

export const technologyStack: string[][] = [
  ["Frontend", "Next.js 16, React 19, TypeScript 5.7, Lucide icons, server-side /api/workspace/* proxy"],
  ["Backend API", "Python 3.11+, FastAPI, Uvicorn, HTTPX, lease-coordinated background collector"],
  ["Storage", "SQLite (default zero-service store, schema v2) and optional PostgreSQL 17 via DATABASE_URL"],
  ["Monitoring & discovery", "ICMP echo probing (3 probes / 30 s), Windows ARP / Linux iproute2 neighbor discovery, Net-SNMP (snmpget / snmpwalk)"],
  ["Network integrations", "SNMPv3 authPriv (IF-MIB bandwidth & resource OIDs), LLDP-MIB switch topology, MikroTik RouterOS v7 REST QoS, HTTPS webhooks"],
  ["Security & access", "Salted scrypt password hashing, hashed server-side session tokens, HttpOnly SameSite=Strict cookies, RBAC, default-deny CIDR authorization"],
];

export const backendModules: string[][] = [
  ["main.py", "FastAPI application entry point, lifespan startup/shutdown, CORS/origin checks, health endpoint, and background collector lifecycle."],
  ["database.py", "Dual SQLite / PostgreSQL persistence layer, schema v2 initialization, v1-to-v2 non-destructive upgrade, and 7-day rolling retention cleanup."],
  ["workspace.py", "First-administrator bootstrap, scrypt auth, session issuance/revocation, login rate limiting, device inventory CRUD, and audit logging."],
  ["monitoring.py", "ICMP probe engine, lease-coordinated 30-second polling loop, latency/loss storage, stale detection, and deduplicated reachability events."],
  ["interfaces.py", "SNMPv3 authPriv adapters for IF-MIB interface Mbps counters (with baseline/reset handling) and scalar CPU/RAM resource OIDs."],
  ["operations.py", "ARP/iproute2 neighbor discovery, LLDP-MIB physical switch topology polling, HTTPS alert webhook delivery with Idempotency-Key, and RouterOS v7 simple-queue controls."],
  ["research.py", "1D isolation forest and 6×MAD latency anomaly scoring, device timeline merger, and administrator-labeled normal vs. incident evaluation reports."],
];

export const rbacMatrix: string[][] = [
  ["Administrator", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
  ["Operator", "Yes", "Yes", "No", "No", "No", "No"],
  ["Viewer", "Yes", "No", "No", "No", "No", "No"],
];

export const securityControls: string[][] = [
  ["First-run bootstrap", "No default credentials are shipped. Setup accepts an administrator username and a password of at least 12 characters, then locks itself once the first account exists."],
  ["Credential & session storage", "Passwords are stored as salted scrypt hashes. Session cookies are HttpOnly and SameSite=Strict with 12-hour expiry; only token hashes are persisted in the database, and logout revokes server-side."],
  ["Write & login protection", "Origin checks guard state-changing requests. Login attempts are rate-limited to 10 attempts per minute per backend client address, and the Next.js proxy does not trust spoofed forwarded IP headers."],
  ["Default-deny subnet scope", "The background collector only probes devices inside administrator-authorized CIDR ranges, preventing arbitrary scanning outside approved networks."],
  ["Audit trail", "Records setup, successful logins, device additions and deletions, user creation, subnet authorization changes, and RouterOS QoS actions."],
];

export const testSuites: string[][] = [
  ["test_workspace.py", "First-administrator setup, authentication, session lifecycle, RBAC enforcement, inventory validation, and audit logs."],
  ["test_monitoring.py", "Subnet authorization checks, ICMP measurement persistence, 120-sample latency history API, stale-reading state, and alert deduplication."],
  ["test_collector.py", "Background collector lease coordination, probe scheduling, timeout vs. collector error handling, and 7-day retention cleanup."],
  ["test_operations.py", "Neighbor discovery, SNMPv3 interface/resource collection, LLDP snapshot updates, webhook idempotency, and RouterOS queue workflows."],
  ["test_snapshot.py", "Demo and workspace snapshot consistency and schema behavior across restarts."],
];

export const runCommands: [string, string][] = [
  [
    "Backend (FastAPI + SQLite)",
    `python -m venv backend/.venv
backend/.venv/Scripts/python -m pip install -r backend/requirements.txt
cd backend
.venv/Scripts/python -m uvicorn app.main:app --host 127.0.0.1 --port 8000`,
  ],
  [
    "Frontend (Next.js workspace & demo)",
    `cd frontend
npm install
npm run dev
# Open http://127.0.0.1:3000/workspace`,
  ],
  [
    "Docker Compose (PostgreSQL 17 stack)",
    `# Set POSTGRES_PASSWORD in your environment first
docker compose up --build
# Frontend binds to http://127.0.0.1:3000/workspace after backend /health passes`,
  ],
  [
    "Optional SNMPv3, LLDP, RouterOS & webhook configuration",
    `NETSPHERE_SNMP_INTERFACES='{"192.168.1.1":[1,2]}'
NETSPHERE_RESOURCE_OIDS='{"192.168.1.1":{"cpu_percent":"...","ram_percent":"..."}}'
NETSPHERE_LLDP_DEVICES='["192.168.1.2"]'
NETSPHERE_ALERT_WEBHOOK='https://hooks.example.internal/netsphere'
NETSPHERE_ROUTER_IP='192.168.1.1'
NETSPHERE_SECURE_COOKIES=1`,
  ],
];
