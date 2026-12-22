export const blogs = [
  // FEATURED CAREER / JOURNEY POST
  {
    slug: "cracking-internships-during-college",
    projectSlug: null,
    type: "Journey",
    title: "How I Cracked Internships in College (and Why I Turned Down Full-Time Offers for My MCA)",
    summary:
      "From knowing only Python and MySQL in 2022 to landing multiple internships by 2024, turning down full-time offers to complete my BCA and MCA with zero gaps, and now being ready to join full-time in my 4th semester.",
    tag: "Career & Academics",
    readTime: "5 min read",
    repoUrl: null,
    liveUrl: null,
    metrics: [
      { label: "Timeline", value: "2022 – 2027 (No Gap)" },
      { label: "Internships", value: "4 Completed (2024–2025)" },
      { label: "Availability", value: "4th Sem · Ready to Join" }
    ],
    techStack: [
      "Python & MySQL",
      "HTML / CSS / JS",
      "React & Express",
      "Node.js & TypeScript",
      "Distributed Systems",
      "Microservices",
      "RAG & AI/ML"
    ],
    architectureMermaid: `flowchart LR
    Y2022["2022: Joined BCA at GGU<br/>(Python & MySQL)"] --> Y1["1st Year BCA<br/>(HTML, CSS, JS)"]
    Y1 --> Y2["2nd Year BCA<br/>(React & Express)"]
    Y2 --> Int["Late 2024 – Apr 2025<br/>4 Internships + 2 Offers"]
    Int --> MCA["2025: Joined MCA (No Gap)<br/>Distributed Systems, Microservices, RAG, AI/ML"]
    MCA --> Now["4th Sem MCA<br/>No Commitments · Ready for Full-Time"]`,
    sections: [
      {
        heading: "Why My Internships Were Short-Duration",
        body: "A question recruiters often ask when looking at my experience timeline is why my internships ran for 1–3 months instead of converting into long-term full-time roles. The reason was strictly academic commitments—not performance. At the end of my internships, I received full-time job offers (including two offers by April 2025), but I had to turn them down because I was committed to completing my degree requirements without dropping out or compromising my coursework."
      },
      {
        heading: "2022–2024: Starting from Python & MySQL to Full-Stack",
        body: "When I joined my BCA at Guru Ghasidas Vishwavidyalaya (GGU) in 2022, I only knew Python and MySQL. Instead of waiting for the curriculum to catch up, I stacked one practical layer each year:",
        bullets: [
          "1st Year (BCA): Built a solid foundation in HTML, CSS, and JavaScript.",
          "2nd Year (BCA): Moved into full-stack web development with React and Express.js, shipping end-to-end projects.",
          "Late 2024 – April 2025: Cracked four remote internships (Elite Tech, Bluestock Fintech, Akkuraa IT Services, and Hybrowlabs Technologies) while managing college exams and classes."
        ]
      },
      {
        heading: "Choosing MCA Over Early Full-Time Offers (Zero Gap)",
        body: "By April 2025, I had two full-time job offers on the table. Rather than stopping at a bachelor's degree, I decided to pursue my Master of Computer Applications (MCA) immediately with zero gap. During my MCA, I pushed far beyond CRUD apps—learning distributed systems, microservices, RAG pipelines, and applied AI/ML, and building systems like Zuvo, Kimiko AI, and MyCircle alongside my studies."
      },
      {
        heading: "1st Year MCA Offers & Where I Stand Today",
        body: "Even during my 1st year of MCA, I continued receiving offers, but college attendance and academic commitments meant I still couldn't join a full-time role. Now I am in my 4th semester—all major academic commitments are behind me, and I am completely free to join a full-time SDE-1, Backend, or Full-Stack role."
      }
    ]
  },

  // PROJECT 1: ZUVO
  {
    slug: "zuvo",
    projectSlug: "zuvo",
    type: "Project",
    title: "Zuvo: Designing a 13-Microservice Blogging & Social Platform",
    summary:
      "How Zuvo separates blogging, social engagement, real-time chat, live streaming, and AI/ML into 13 microservices behind an API Gateway with Redis Streams, Opossum circuit breakers, and OpenTelemetry.",
    tag: "Distributed Systems",
    readTime: "6 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Zuvo",
    liveUrl: null,
    metrics: [
      { label: "Services", value: "13 Microservices + Gateway" },
      { label: "Automated Tests", value: "188 Passing" },
      { label: "Event Bus", value: "Redis Streams + DLQ" }
    ],
    techStack: [
      "Node.js (JS Backend)",
      "TypeScript (Web & Mobile)",
      "Next.js 14",
      "Expo React Native",
      "Python FastAPI",
      "MongoDB",
      "Redis Streams",
      "Qdrant",
      "LiveKit",
      "Opossum Circuit Breakers",
      "OpenTelemetry",
      "Jaeger",
      "Prometheus",
      "Nginx",
      "Docker"
    ],
    screenshots: [
      { src: "/thumbnails/zuvo-landing.webp", caption: "Zuvo Landing Page" },
      { src: "/thumbnails/zuvo-explore.webp", caption: "Explore Masonry & Marketplace" },
      { src: "/thumbnails/zuvo-feed.webp", caption: "Home Feed & Org Context" },
      { src: "/thumbnails/zuvo-auth.webp", caption: "Authentication & Onboarding" }
    ],
    architectureMermaid: `flowchart TD
    Client[Web Next.js & Mobile Expo] --> Nginx[Nginx Reverse Proxy]
    Nginx --> Gateway[API Gateway :5000]
    Gateway --> Core[Auth / Blog / Chat / Feed / Search / Interactions]
    Gateway --> Domain[Media / Realtime / Community-Org / Marketplace / Live]
    Gateway --> AIML[AI/ML Service - Python FastAPI]
    Core --> Streams[(Redis Streams - zuvo_tasks)]
    Streams --> Worker[Worker Service + DLQ]
    Core --> Mongo[(MongoDB)]
    AIML --> Qdrant[(Qdrant Vector DB)]
    Domain --> LiveKit[LiveKit WebRTC]
    Gateway -.-> OTel[OpenTelemetry -> Jaeger & Prometheus]`,
    sections: [
      {
        heading: "1. Problem & Architectural Goal",
        body: "Social publishing platforms combine very different workloads: low-latency feed reads, transactional auth, FFmpeg media transcoding, WebSocket chat, live WebRTC rooms, and semantic AI ranking. Coupling these in a monolith turns any single bottleneck into a platform-wide outage. Zuvo isolates each domain into 13 independent services (12 Node.js JavaScript services and 1 Python FastAPI AI/ML service) behind an API Gateway."
      },
      {
        heading: "2. Service Topology & Shared Kernel",
        body: "Every Node.js service imports @zuvo/shared rather than duplicating governance or schema logic.",
        bullets: [
          "API Gateway: single public ingress with rate limiting, Helmet security headers, Swagger docs, WebSocket upgrade routing, and batch telemetry ingestion.",
          "Domain Services: auth (JWT rotation, bcrypt, Google OAuth, RBAC), blog, chat, feed (chronological + AI-ranked), interactions (atomic likes/comments/moderation), media (Multer, Cloudinary, FFmpeg), realtime (Socket.io + Redis adapter), search (hybrid + Qdrant), community-org (multi-tenant RBAC), live (LiveKit video/Spaces), marketplace (geospatial classifieds), and worker.",
          "AI/ML Service (FastAPI + Qdrant): embeddings, semantic search, related posts, writing assist, TL;DR/Q&A, smart chat replies, feed ranking, fraud scoring, and content moderation."
        ]
      },
      {
        heading: "3. Resilience, Async Fan-Out & Observability",
        body: "Inter-service calls are wrapped in Opossum circuit breakers so a stopped or degraded AI/ML container does not break /feed/for-you, /search, /blogs, or /auth/me.",
        bullets: [
          "Redis Streams (zuvo_tasks) + Dead-Letter Queue (zuvo_tasks:dlq) decouple feed fan-out, notifications, search cache invalidation, VOD archiving, and GDPR scrubbing.",
          "OpenTelemetry exports distributed traces to Jaeger (:16686) alongside Prometheus /metrics endpoints across services.",
          "Verified with 188 automated tests (170 backend, 4 pytest AI/ML, 5 Web, 9 Mobile) and staged load tests up to 100 concurrent VUs."
        ]
      }
    ]
  },

  // PROJECT 2: KIMIKO
  {
    slug: "kimiko",
    projectSlug: "kimiko",
    type: "Project",
    title: "Kimiko AI: Local-First Multimodal Agent with Three-Tier Memory",
    summary:
      "Building a privacy-preserving, local-first AI agent platform with FastAPI, LangGraph, Ollama, Whisper/Piper, and three-tier memory across PostgreSQL, Qdrant, and Redis.",
    tag: "Data & AI",
    readTime: "5 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Kimiko",
    liveUrl: null,
    metrics: [
      { label: "Memory Tiers", value: "3 (PG / Qdrant / Redis)" },
      { label: "Unit & Schema Tests", value: "53+ Passing" },
      { label: "Execution", value: "100% Local-First" }
    ],
    techStack: [
      "Python 3.11+",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Next.js (React 19)",
      "TypeScript",
      "Tailwind CSS 4",
      "PostgreSQL + Alembic",
      "Qdrant",
      "Redis",
      "Celery",
      "Ollama (Qwen 3.5 / EmbeddingGemma 2)",
      "Whisper STT",
      "Piper TTS",
      "Docker"
    ],
    screenshots: [],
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
    Retrieval --> Router[Model Router & VRAM Scheduler]
    Router --> Ollama[Local Ollama]
    Ollama --> Agent[LangGraph ReAct Agent]
    Agent --> Tools[Plugin Tool Executor]
    Tools --> Agent
    API --> Celery[(Celery / Redis Worker)]`,
    sections: [
      {
        heading: "1. Why Local-First Multimodal AI",
        body: "Cloud AI assistants send private conversation history, documents, and images to third-party APIs and forget long-term context across sessions. Kimiko AI runs multimodal inference, retrieval, and memory evolution locally on consumer hardware (such as an RTX-equipped laptop) while remaining extensible through dynamic tool plugins."
      },
      {
        heading: "2. Three-Tier Memory & Fact Evolution",
        body: "Kimiko mirrors human recall by separating short-, mid-, and long-term storage.",
        bullets: [
          "Redis: low-latency cache for recent conversation history and Celery task brokering.",
          "Qdrant: vector database for semantic RAG retrieval over past interactions and documents.",
          "PostgreSQL + Alembic: long-term structured user identities, preferences, and extracted facts, with idempotent schema migrations in production.",
          "Fact Evolution Cycle: background Celery workers extract structured facts from conversations and apply exponential decay so stale facts fade naturally."
        ]
      },
      {
        heading: "3. Multimodal Pipeline & VRAM Scheduling",
        body: "Every request enters FastAPI, branches by modality (Whisper STT for voice, Qwen 3.5 multimodal for images, or text intent classification), retrieves context from all three memory tiers, and executes inside a LangGraph ReAct loop. A hardware-aware model scheduler swaps Ollama models in and out of GPU VRAM as needed."
      }
    ]
  },

  // PROJECT 3: MYCIRCLE
  {
    slug: "mycircle",
    projectSlug: "mycircle",
    type: "Project",
    title: "MyCircle: Hyperlocal Exchange Across Web and React Native",
    summary:
      "Structuring a monorepo for a hyperlocal jobs, services, sales, rentals, and barter platform with Express, Socket.IO, MongoDB, React, and React Native.",
    tag: "Full-Stack",
    readTime: "4 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/MyCircle",
    liveUrl: "https://mycircle-9gm5.onrender.com",
    metrics: [
      { label: "Clients", value: "Web + React Native" },
      { label: "Proximity Radii", value: "500m / 1km / 2km" },
      { label: "Realtime", value: "Socket.IO + Redis" }
    ],
    techStack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "React Native (Bare)",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Redis",
      "Socket.IO",
      "Google OAuth",
      "Docker"
    ],
    screenshots: [
      { src: "/thumbnails/mycircle.webp", caption: "MyCircle Live Web Landing" }
    ],
    architectureMermaid: `flowchart TD
    Web[React + Vite Web Client] --> API[Node.js / Express API]
    Mobile[React Native TypeScript App] --> API
    API --> Socket[Socket.IO Realtime Gateway]
    API --> Redis[(Redis Cache & Queues)]
    API --> Mongo[(MongoDB Geospatial)]`,
    sections: [
      {
        heading: "1. Monorepo Architecture",
        body: "MyCircle ships as a unified repository (MyCircleAppSuite/) containing the backend Server/ (Node.js, Express, MongoDB, Redis, Socket.io), the Web/ client (React, Vite, Tailwind), and the Mobile/ app (bare React Native with TypeScript). Root npm scripts orchestrate installation, linting, mobile type-checking, server tests, and Docker Compose startup."
      },
      {
        heading: "2. Privacy-Preserving Proximity Discovery",
        body: "Hyperlocal marketplaces need accurate distance filtering without leaking exact home addresses. MyCircle supports configurable 500m, 1km, and 2km proximity-based discovery for jobs, services, sales, rentals, and barter while keeping exact coordinates private."
      },
      {
        heading: "3. Request-First Chat & Realtime Sync",
        body: "Users browse nearby listings freely and sign in via Google OAuth to like, comment, request contact, and start real-time Socket.IO conversations backed by MongoDB persistence and Redis."
      }
    ]
  },

  // PROJECT 4: WHITEBOARD.IO
  {
    slug: "whiteboard",
    projectSlug: "whiteboard",
    type: "Project",
    title: "Whiteboard.io: Real-Time Canvas, WebRTC Voice & Multi-Provider AI",
    summary:
      "Inside the Canvas 2D + SVG spatial-indexed engine, P2P WebRTC audio mesh, author blame mode, and resilient multi-LLM diagram generator.",
    tag: "Real-Time Systems",
    readTime: "6 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Whiteboard.io",
    liveUrl: "https://whiteboard-io-1.onrender.com",
    metrics: [
      { label: "Spatial Index", value: "256px 2D Grid" },
      { label: "Voice Chat", value: "WebRTC P2P Mesh" },
      { label: "AI Shield", value: "5-Layer Failover" }
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite 6",
      "Tailwind CSS 4",
      "HTML5 Canvas 2D + SVG",
      "Node.js",
      "Express",
      "Socket.io 4.8",
      "WebRTC RTCPeerConnection",
      "MongoDB",
      "IndexedDB",
      "Gemini / Groq / NIM / Ollama"
    ],
    screenshots: [
      { src: "/thumbnails/whiteboard.webp", caption: "Whiteboard.io Solo & Multiplayer Workspace" }
    ],
    architectureMermaid: `flowchart LR
    U1[User 1 Canvas + WebRTC] <-->|Socket.io + Signaling| Server[Node.js / Express Engine]
    U2[User 2 Canvas + WebRTC] <-->|Socket.io + Signaling| Server
    U1 <-.->|P2P Audio Mesh| U2
    Server --> Mongo[(MongoDB Attribution & Rooms)]
    Server --> AIShield[5-Layer AI Failover Shield]
    AIShield --> Providers[Gemini / Groq / NIM / OpenRouter / DeepSeek / Ollama / Procedural]`,
    sections: [
      {
        heading: "1. Infinite Canvas & Offline Continuity",
        body: "Whiteboard.io pairs an HTML5 Canvas 2D + SVG hybrid engine with a 256px 2D spatial index for O(log N + K) culling and hit-testing, Ramer-Douglas-Peucker stroke simplification, and 50ms drag coalescing. Users can sketch immediately in Solo Mode backed by IndexedDB and BroadcastChannel cross-tab sync, then migrate to a live room in one click."
      },
      {
        heading: "2. Resilient Multi-Provider AI Diagram Engine",
        body: "Inside the AI Generate and AI Chat dialogs, users can switch between Google Gemini, Groq, NVIDIA NIM, OpenRouter, DeepSeek, local Ollama, or Auto failover across mind maps, flowcharts, sticky boards, and system architectures.",
        bullets: [
          "5-layer resilience shield: IP rate limiting, 2-hour response cache, outbound queue pacing, 404/503 circuit breakers, and an offline procedural layout fallback."
        ]
      },
      {
        heading: "3. P2P Voice Mesh, Blame Mode & Governance",
        body: "Built-in WebRTC RTCPeerConnection audio mesh renders live speaking halos around collaborator cursors. Every element carries server-stamped createdBy and lastModifiedBy metadata for hover tooltips, Blame Mode colorization, and an Activity Timeline, alongside host locks and a 15-second democratic Vote-to-Clear."
      }
    ]
  },

  // PROJECT 5: SYNAPSE
  {
    slug: "synapse",
    projectSlug: "synapse",
    type: "Project",
    title: "SYNAPSE: Multi-Model Local AI Assistant with FAISS RAG",
    summary:
      "Routing between Qwen2.5, DeepSeek-Coder, and Llama 3.2 locally with FAISS vector search, Llava vision, Whisper/TTS, and an execution sandbox.",
    tag: "Data & AI",
    readTime: "4 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/LLMContext",
    liveUrl: null,
    metrics: [
      { label: "Model Routing", value: "3 Specialized LLMs" },
      { label: "Vector Store", value: "FAISS RAG" },
      { label: "Streaming", value: "Socket.IO Token Stream" }
    ],
    techStack: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "Socket.IO",
      "MongoDB (Mongoose)",
      "Python",
      "Ollama",
      "FAISS",
      "Llava Vision",
      "Whisper",
      "Qwen-TTS"
    ],
    screenshots: [],
    architectureMermaid: `flowchart LR
    U[User] --> FE[React / Vite Frontend]
    FE -->|Socket.IO + REST| BE[Express + Socket.IO Backend]
    BE -->|Mongoose| MDB[(MongoDB)]
    BE -->|HTTP :11434| OLL[Ollama Router - Qwen2.5 / DeepSeek / Llama 3.2]
    BE -->|FAISS| VS[(FAISS Vectorstore)]
    BE -->|Search| WEB[(Internet Deep Search)]`,
    sections: [
      {
        heading: "1. Neural Preference Routing & FAISS RAG",
        body: "SYNAPSE routes prompts across three specialized local Ollama models—Qwen2.5 7B for reasoning, DeepSeek-Coder for programming tasks, and Llama 3.2 3B for fast casual queries—paired with FAISS vector search featuring out-of-domain rejection and optional internet deep search."
      },
      {
        heading: "2. Multimodal Hub & Code Sandbox",
        body: "Beyond text chat, SYNAPSE integrates Llava for image analysis, Whisper and emotion-aware Qwen-TTS for voice, PDF parsing and report generation, and an isolated JavaScript/Python execution sandbox streamed in real time over Socket.IO."
      }
    ]
  },

  // PROJECT 6: VAANI
  {
    slug: "vaani",
    projectSlug: "vaani",
    type: "Project",
    title: "Vaani: Real-Time Messaging Across Web, Express & Mobile",
    summary:
      "Building 1-to-1 and group messaging with presence, read receipts, media/voice sharing, and friend discovery using Express, Socket.IO, and React.",
    tag: "Full-Stack",
    readTime: "4 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Vaani",
    liveUrl: "https://vaani-11o3.onrender.com",
    metrics: [
      { label: "Workspaces", value: "Web + Server + Mobile" },
      { label: "Realtime", value: "Socket.IO Presence" },
      { label: "Media", value: "Images, Video & Voice" }
    ],
    techStack: [
      "React",
      "Vite",
      "React Native / Expo",
      "Node.js",
      "Express",
      "Socket.IO",
      "MongoDB",
      "JWT",
      "Google OAuth",
      "Cloudinary"
    ],
    screenshots: [
      { src: "/thumbnails/vaani.webp", caption: "Vaani Live Web Application" }
    ],
    architectureMermaid: `flowchart TD
    Web[React + Vite Web] --> API[Express + Socket.IO Server]
    Mobile[Expo Mobile Workspace] --> API
    API --> Mongo[(MongoDB)]
    API --> Cloud[Cloudinary Media Storage]
    API --> Auth[JWT + Google OAuth]`,
    sections: [
      {
        heading: "1. Multi-Client Architecture",
        body: "Vaani (Canvas Chat) is organized into server/ (Express + Socket.IO), web/ (React + Vite), and mobile/ (React Native / Expo). It handles 1-to-1 and group messaging with real-time typing indicators, online presence, and read/delivered receipts."
      },
      {
        heading: "2. Rich Media, Social Graph & Group Admin",
        body: "Users can share images, videos, files, and voice notes stored via Cloudinary, react and reply to specific messages, manage friend requests and blocking, and administer group chats and invite flows with JWT and Google OAuth."
      }
    ]
  },

  // PROJECT 7: LEADERBOARD
  {
    slug: "leaderboard",
    projectSlug: "leaderboard",
    type: "Project",
    title: "EliteBoards: Real-Time Academic & Competitive Leaderboards",
    summary:
      "Using Redis Sorted Sets, distributed SETNX submit locks, MongoDB aggregation fallbacks, and Socket.IO across React 19 web and Expo mobile clients.",
    tag: "Full-Stack",
    readTime: "4 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Leaderboard",
    liveUrl: "https://leaderboard-xgi1.onrender.com/",
    metrics: [
      { label: "Ranking Structure", value: "Redis Sorted Sets (ZSets)" },
      { label: "Idempotency", value: "Distributed SETNX Lock" },
      { label: "Resilience", value: "Circuit Breaker -> MongoDB" }
    ],
    techStack: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "Expo SDK 55",
      "TanStack Query",
      "Node.js",
      "Express 5",
      "Socket.IO",
      "MongoDB Atlas",
      "Upstash Redis (ZSets)",
      "Passport.js Google OAuth",
      "Cloudinary"
    ],
    screenshots: [
      { src: "/thumbnails/leaderboard.webp", caption: "EliteBoards Live Web Portal" }
    ],
    architectureMermaid: `flowchart TD
    Web[React 19 Web Portal] <-->|REST & Socket.IO| API[Express 5 API]
    Mobile[Expo Mobile App] <-->|REST & Socket.IO| API
    API --> Auth[Google OAuth + JWT]
    API --> Mutex[Redis SETNX Submit Lock]
    API <--> Redis[(Upstash Redis ZSets)]
    API <--> Mongo[(MongoDB Atlas Fallback & Persistence)]`,
    sections: [
      {
        heading: "1. Concurrency-Safe Ranking Engine",
        body: "EliteBoards computes live rankings using Redis Sorted Sets (ZSets) with composite scoring and deterministic timestamp tie-breaking. To prevent duplicate submissions and reaction race conditions, it uses a distributed Redis SETNX idempotency mutex and atomic MongoDB array operators ($addToSet, $pull)."
      },
      {
        heading: "2. Fail-Fast Circuit Breaker & Cross-Platform Clients",
        body: "An active circuit breaker drops unreachable Redis connections quickly and falls back to MongoDB aggregation pipelines. The repository pairs an Express 5 + Socket.IO backend with a React 19 web portal and an Expo SDK 55 mobile app with offline JSON disk caching, backed by GitHub Actions CI/CD and CodeQL."
      }
    ]
  },

  // INTERNSHIP 1: HYBROWLABS
  {
    slug: "internship-hybrowlabs",
    projectSlug: null,
    type: "Internship",
    title: "Technical Intern at Hybrowlabs Technologies (Feb – Apr 2025)",
    summary:
      "Shipping client-facing React modules integrated with REST APIs and building a live GPS-tracking web dashboard prototype.",
    tag: "Internship · Pune, Remote",
    readTime: "3 min read",
    repoUrl: null,
    liveUrl: null,
    techStack: ["React", "REST APIs", "JavaScript", "GPS / Live Feeds", "Web Dashboard"],
    sections: [
      {
        heading: "Role & Context",
        body: "From February 2025 to April 2025, I worked remotely as a Technical Intern at Hybrowlabs Technologies (Pune), focusing on client-facing frontend engineering and live data visualization."
      },
      {
        heading: "Key Deliverables",
        bullets: [
          "Delivered client-facing React modules integrated with backend REST APIs.",
          "Built a GPS-tracking prototype that ingested live location feeds and displayed real-time position updates on a web dashboard."
        ]
      }
    ]
  },

  // INTERNSHIP 2: AKKURAA
  {
    slug: "internship-akkuraa",
    projectSlug: null,
    type: "Internship",
    title: "Full Stack Developer Intern at Akkuraa IT Services (Jan – Feb 2025)",
    summary:
      "Building and deploying a full-stack MERN application with REST APIs, React Native interfaces, and Render/Vercel release workflows.",
    tag: "Internship · Bangalore, Remote",
    readTime: "3 min read",
    repoUrl: null,
    liveUrl: null,
    certificateUrl: "/IntershipCertificate.pdf",
    techStack: ["MongoDB", "Express.js", "React", "Node.js", "React Native", "Render", "Vercel"],
    sections: [
      {
        heading: "Role & Context",
        body: "During January–February 2025, I interned remotely as a Full Stack Developer Intern with Akkuraa IT Services (Bangalore), shipping both web and mobile interfaces."
      },
      {
        heading: "Key Deliverables",
        bullets: [
          "Built and deployed a full-stack MERN application with REST APIs and React Native interfaces.",
          "Managed production deployments on Render and Vercel, including environment configuration and release workflows."
        ]
      }
    ]
  },

  // INTERNSHIP 3: BLUESTOCK
  {
    slug: "internship-bluestock",
    projectSlug: null,
    type: "Internship",
    title: "SDE Intern at Bluestock Fintech (Nov – Dec 2024)",
    summary:
      "Integrating secure REST APIs into React frontend components and supporting user authentication workflows for fintech applications.",
    tag: "Internship · Pune, Remote",
    readTime: "2 min read",
    repoUrl: null,
    liveUrl: null,
    certificateUrl: "/bluestock.jpg",
    techStack: ["React", "REST APIs", "Authentication Workflows", "JavaScript"],
    sections: [
      {
        heading: "Role & Context",
        body: "From November 2024 to December 2024, I worked remotely as an SDE Intern at Bluestock Fintech (Pune), connecting React UI modules with authenticated backend services."
      },
      {
        heading: "Key Deliverables",
        bullets: [
          "Integrated secure REST APIs into React frontend components, ensuring reliable data flow and user authentication workflows for fintech applications."
        ]
      }
    ]
  },

  // INTERNSHIP 4: ELITE TECH
  {
    slug: "internship-elite-tech",
    projectSlug: null,
    type: "Internship",
    title: "Full Stack Intern at Elite Tech (Oct – Nov 2024)",
    summary:
      "Developing Photoshare, a full-stack social platform with JWT authentication, Firebase image uploads, and real-time sharing.",
    tag: "Internship · Delhi, Remote",
    readTime: "2 min read",
    repoUrl: null,
    liveUrl: null,
    techStack: ["React", "Node.js", "Express.js", "JWT", "Firebase", "Real-Time Sharing"],
    sections: [
      {
        heading: "Role & Context",
        body: "From October 2024 to November 2024, I worked remotely as a Full Stack Intern at Elite Tech (Delhi), building an end-to-end social media application."
      },
      {
        heading: "Key Deliverables",
        bullets: [
          "Developed Photoshare, a full-stack social platform featuring JWT authentication, Firebase image uploads, and real-time content sharing."
        ]
      }
    ]
  }
];
