export const projects = [
  // LIVE & RUNNING (FEATURED TOP)
  {
    slug: "mycircle",
    title: "MyCircle - Hyperlocal Exchange Platform",
    oneLiner: "Hyperlocal exchange platform for jobs, services, sales, rentals, and barter across web and mobile.",
    problem: "Local classifieds and community boards lack real-time coordination and often expose users' exact coordinates. MyCircle connects nearby users for jobs, services, rentals, and barter while keeping exact locations private.",
    myRole: "Built the monorepo spanning the Node.js/Express REST and Socket.IO API, the React Vite web client, and the React Native TypeScript mobile app with Dockerized backend orchestration.",
    stack: ["React", "React Native", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.IO", "Redis"],
    category: "Full-Stack",
    status: "live",
    metrics: [],
    hardestProblem: "Delivering low-latency proximity discovery and real-time updates consistently across both web and bare React Native mobile clients without leaking exact user coordinates.",
    architectureImage: null,
    architectureMermaid: `flowchart TD
    Web[React Web Client] --> Server[Node.js / Express API]
    Mobile[React Native Mobile] --> Server
    Server --> Realtime[Socket.IO Gateway]
    Server --> Cache[(Redis)]
    Server --> Database[(MongoDB)]`,
    liveUrl: "https://mycircle-9gm5.onrender.com",
    thumbnail: "/thumbnails/mycircle.webp",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/MyCircle",
    demoVideoUrl: null,
    featured: true
  },
  {
    slug: "vaani",
    title: "Vaani - Real-Time Messaging Platform",
    oneLiner: "Real-time messaging platform supporting 1-to-1/group chats, presence, and media sharing.",
    stack: ["React", "Node.js", "Express", "Socket.io", "MongoDB"],
    category: "Full-Stack",
    status: "live",
    liveUrl: "https://vaani-11o3.onrender.com",
    thumbnail: "/thumbnails/vaani.webp",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Vaani",
    featured: true
  },
  {
    slug: "leaderboard",
    title: "Leaderboard",
    oneLiner: "Real-time academic and competitive leaderboard platform with Redis Sorted Sets, Socket.IO updates, and React/Expo clients.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Redis", "Socket.io", "Tailwind CSS"],
    category: "Full-Stack",
    status: "live",
    liveUrl: "https://leaderboard-xgi1.onrender.com/",
    thumbnail: "/thumbnails/leaderboard.webp",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Leaderboard",
    featured: true
  },

  // MORE ADVANCED & CURRENTLY WORKING (FEATURED)
  {
    slug: "zuvo",
    title: "Zuvo - Distributed Microservices Platform",
    oneLiner: "Event-driven distributed microservices platform for blogging, social engagement, and content delivery across 13 services.",
    problem: "Monolithic blogging and social platforms couple feed ranking, real-time chat, media processing, and AI enrichment into a single failure domain. Zuvo separates these concerns into 13 independent microservices behind an API gateway so a slow or failing downstream service does not cascade across the platform.",
    myRole: "Designed and built the 13-service backend (12 Node.js JavaScript services and 1 Python FastAPI AI/ML service), the shared @zuvo/shared kernel, and the TypeScript Next.js web and Expo React Native mobile clients.",
    stack: [
      "Node.js (JS Backend)",
      "TypeScript (Web & Mobile)",
      "FastAPI",
      "Redis Streams",
      "MongoDB",
      "Qdrant",
      "LiveKit",
      "Docker",
      "OpenTelemetry",
      "Jaeger",
      "Prometheus",
      "Nginx"
    ],
    category: "Distributed Systems",
    status: "active",
    metrics: [
      { label: "Architecture", value: "13 Microservices + Gateway" },
      { label: "Automated Tests", value: "188 Passing" }
    ],
    hardestProblem: "Preventing cascading outages when the AI/ML or downstream services degrade. I implemented Opossum circuit breakers in @zuvo/shared, Redis Streams (zuvo_tasks) with dead-letter queues for async fan-out, and OpenTelemetry tracing exported to Jaeger and Prometheus.",
    architectureImage: null,
    architectureMermaid: `flowchart TD
    Client[Web & Mobile Clients] --> Nginx[Nginx Reverse Proxy]
    Nginx --> Frontend[Next.js Web]
    Nginx --> Gateway[API Gateway]
    Gateway --> Core[Auth / Blog / Chat / Feed / Search / Interactions]
    Gateway --> Domain[Media / Realtime / Community-Org / Marketplace / Live]
    Gateway --> AIML[AI/ML Service - FastAPI]
    Core --> Streams[(Redis Streams)]
    Streams --> Worker[Worker Service]
    Core --> Mongo[(MongoDB)]
    AIML --> Qdrant[(Qdrant Vector DB)]
    Domain --> LiveKit[LiveKit WebRTC]
    Gateway -.-> OTel[OpenTelemetry -> Jaeger & Prometheus]`,
    liveUrl: null,
    thumbnail: "/thumbnails/zuvo-explore.webp",
    screenshots: [
      { src: "/thumbnails/zuvo-landing.webp", caption: "Landing Page" },
      { src: "/thumbnails/zuvo-explore.webp", caption: "Explore Masonry & Marketplace" },
      { src: "/thumbnails/zuvo-feed.webp", caption: "Home Feed & Org Context" },
      { src: "/thumbnails/zuvo-auth.webp", caption: "Authentication & Onboarding" }
    ],
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Zuvo",
    demoVideoUrl: null,
    featured: true
  },
  {
    slug: "synapse",
    title: "SYNAPSE - Local Multimodal AI Assistant",
    oneLiner: "Local multimodal AI assistant using local model routing, FAISS RAG, and multi-modal speech/vision.",
    stack: ["Python", "Ollama", "FAISS", "RAG"],
    category: "Data and AI",
    status: "active",
    liveUrl: null,
    repoUrl: "https://github.com/PARASMANI-KHUNTE/LLMContext",
    featured: true
  },
  {
    slug: "kimiko",
    title: "Kimiko - Local Multimodal Vision & RAG Pipeline",
    oneLiner: "Local-first multimodal AI agent platform with three-tier memory, LangGraph reasoning, and Ollama inference.",
    problem: "Cloud AI assistants send private conversation history, documents, and images to external APIs and lose long-term context across sessions. Kimiko runs multimodal inference and retrieval locally on consumer hardware while maintaining structured, semantic, and session memory.",
    myRole: "Built the FastAPI backend, LangGraph agent loop, three-tier memory system (PostgreSQL facts, Qdrant semantic vectors, Redis history), Celery background fact-extraction workers, and the Next.js TypeScript web interface.",
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Next.js",
      "TypeScript",
      "Celery",
      "Redis",
      "PostgreSQL",
      "Qdrant",
      "Ollama",
      "Whisper",
      "Piper",
      "Docker"
    ],
    category: "Data and AI",
    status: "active",
    metrics: [
      { label: "Memory Tiers", value: "3-Tier (PG / Qdrant / Redis)" },
      { label: "Unit & Schema Tests", value: "53+ Passing" }
    ],
    hardestProblem: "Keeping retrieval fast and memory relevant without cloud APIs or exhausting local VRAM. I built a hybrid model router and VRAM scheduler alongside a Celery-backed fact evolution cycle that extracts structured facts and applies exponential decay.",
    architectureImage: null,
    architectureMermaid: `flowchart TD
    Web[Next.js Web UI] --> API[FastAPI Service]
    API --> Modality{Modality}
    Modality -- Voice --> Whisper[Whisper STT]
    Modality -- Image --> Vision[Vision Engine - Qwen 3.5]
    Modality -- Text --> Intent[Intent Classifier]
    Whisper --> Intent
    Vision --> Intent
    Intent --> Retrieval[Retrieval Engine]
    Retrieval --> PG[(PostgreSQL Facts)]
    Retrieval --> Qdrant[(Qdrant Semantic)]
    Retrieval --> Redis[(Redis History)]
    Retrieval --> Router[Model Router & LangGraph]
    Router --> Ollama[Local Ollama]
    API --> Celery[(Celery / Redis Worker)]`,
    liveUrl: null,
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Kimiko",
    demoVideoUrl: null,
    featured: true
  },

  // MORE PROJECTS (featured: false - only those with liveUrl or repoUrl)
  {
    slug: "whiteboard",
    title: "Whiteboard.io - Collaborative AI Canvas",
    oneLiner: "Real-time collaborative whiteboard with multi-user Canvas/SVG drawing, WebRTC voice mesh, and multi-provider AI diagram synthesis.",
    problem: "Creating a real-time collaborative whiteboard that supports concurrent multi-user drawing, voice communication, and AI-assisted diagram generation.",
    myRole: "Built the React/TypeScript canvas client, Node.js/Socket.io real-time server, WebRTC audio signaling, and multi-provider AI diagram engine.",
    stack: ["React", "TypeScript", "Node.js", "Express", "Socket.io", "WebRTC", "Tailwind CSS"],
    category: "Real-Time Systems",
    metrics: [],
    hardestProblem: "Synchronizing concurrent canvas edits and spatial indexing across clients while keeping AI diagram generation resilient with provider failover.",
    architectureImage: null,
    architectureMermaid: `flowchart LR
    User1[User 1 Canvas] <--> WebSockets[Socket.io Server]
    User2[User 2 Canvas] <--> WebSockets
    WebSockets <--> Backend[Node.js Express Engine]
    Backend --> AIModule[Multi-Provider AI Engine]`,
    liveUrl: "https://whiteboard-io-1.onrender.com",
    thumbnail: "/thumbnails/whiteboard.webp",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Whiteboard.io",
    demoVideoUrl: null,
    featured: false
  }
];

export const featuredProjects = projects.filter((p) => p.featured);
export const liveFeaturedProjects = featuredProjects.filter((p) => p.status === "live");
export const activeFeaturedProjects = featuredProjects.filter((p) => p.status === "active");
export const moreProjects = projects.filter((p) => !p.featured && (p.liveUrl || p.repoUrl));
