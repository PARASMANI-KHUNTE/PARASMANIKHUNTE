export const blogs = [
  // PROJECT BLOGS (grounded in each repo's README.md)
  {
    slug: "zuvo",
    projectSlug: "zuvo",
    type: "Project",
    title: "Zuvo: Designing a 13-Microservice Blogging & Social Platform",
    summary:
      "How Zuvo separates blogging, social engagement, real-time chat, live streaming, and AI/ML into 13 microservices behind an API Gateway with Redis Streams and OpenTelemetry.",
    tag: "Distributed Systems",
    readTime: "5 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Zuvo",
    liveUrl: null,
    sections: [
      {
        heading: "Overview",
        body: "Zuvo is an event-driven, distributed microservices platform for high-concurrency blogging, real-time social engagement, and content delivery. Instead of coupling feed ranking, media transcoding, chat, and AI enrichment into one process, it splits responsibilities across 13 microservices (12 Node.js JavaScript services and 1 Python FastAPI AI/ML service) behind a single API Gateway."
      },
      {
        heading: "Core Services & Shared Kernel",
        body: "The gateway handles rate limiting, Helmet security headers, Swagger docs, WebSocket upgrades, and telemetry ingestion, routing to auth, blog, chat, feed, interactions, media, realtime, search, worker, community-org, live, marketplace, and ai-ml. All Node services share a @zuvo/shared kernel for Mongoose domain models, RBAC helpers, Opossum circuit breakers, Redis Streams messaging, and OpenTelemetry instrumentation."
      },
      {
        heading: "Resilience, Observability & Clients",
        body: "Asynchronous tasks (feed fan-out, notifications, search cache invalidation, and AI enrichment) flow through Redis Streams (zuvo_tasks) with a dead-letter queue. Traces and metrics export to Jaeger and Prometheus, while TypeScript clients run on Next.js 14 (Web/) and Expo React Native (MobileApp/ZuvoMobile/) with 188 automated tests across backend, AI/ML, web, and mobile."
      }
    ]
  },
  {
    slug: "kimiko",
    projectSlug: "kimiko",
    type: "Project",
    title: "Kimiko AI: Local-First Multimodal Agent with Three-Tier Memory",
    summary:
      "Building a local-first AI agent platform with FastAPI, LangGraph, Ollama, Whisper/Piper, and three-tier memory across PostgreSQL, Qdrant, and Redis.",
    tag: "Data & AI",
    readTime: "4 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Kimiko",
    liveUrl: null,
    sections: [
      {
        heading: "Overview",
        body: "Kimiko AI is a local-first, multimodal, and extensible AI agent platform designed to run on consumer-grade hardware without sending private data to external LLM APIs. It pairs a Next.js (React 19, TypeScript, Tailwind CSS 4) frontend with an asynchronous Python 3.11+ FastAPI backend."
      },
      {
        heading: "Three-Tier Memory & Fact Evolution",
        body: "Kimiko models recall across three storage layers: Redis for recent session history, Qdrant for semantic RAG vectors, and PostgreSQL (managed via Alembic in production) for long-term structured facts and user preferences. A background Celery worker runs a fact-evolution cycle that extracts structured facts and applies exponential decay so stale context fades naturally."
      },
      {
        heading: "Multimodal Pipeline & Model Routing",
        body: "Voice inputs route through Whisper STT, images through a Qwen 3.5 multimodal vision path, and responses can be synthesized with Piper TTS. A LangGraph ReAct agent loop coordinates tool plugins while a hardware-aware model router swaps local Ollama models (including EmbeddingGemma 2) in and out of GPU VRAM."
      }
    ]
  },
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
    sections: [
      {
        heading: "Overview",
        body: "MyCircle is a hyperlocal exchange platform for jobs, services, sales, rentals, and barter. It ships as a single monorepo (MyCircleAppSuite/) containing a Node.js + Express REST and realtime API, a React + Vite + Tailwind web client, and a bare React Native + TypeScript mobile app."
      },
      {
        heading: "Proximity Discovery & Real-Time Updates",
        body: "Users can discover nearby posts across configurable 500m, 1km, and 2km radii without exposing their exact coordinates. Socket.IO and Redis back live updates and request-first chat workflows once users sign in via Google OAuth."
      },
      {
        heading: "Monorepo Tooling & Verification",
        body: "Root orchestration scripts coordinate dependency installation, linting across web and mobile, TypeScript type-checking for mobile, server test suites, mobile smoke tests, and Docker Compose startup for MongoDB, Redis, API, and worker containers."
      }
    ]
  },
  {
    slug: "whiteboard",
    projectSlug: "whiteboard",
    type: "Project",
    title: "Whiteboard.io: Real-Time Canvas, WebRTC Voice & Multi-Provider AI",
    summary:
      "Inside the Canvas 2D + SVG spatial-indexed engine, P2P WebRTC audio mesh, author blame mode, and resilient multi-LLM diagram generator.",
    tag: "Real-Time Systems",
    readTime: "5 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Whiteboard.io",
    liveUrl: "https://whiteboard-io-1.onrender.com",
    sections: [
      {
        heading: "Infinite Canvas & Spatial Indexing",
        body: "Whiteboard.io combines an HTML5 Canvas 2D and SVG hybrid renderer with a 256px 2D spatial index, Ramer-Douglas-Peucker stroke simplification, and 50ms drag-update coalescing. Users can work offline in Solo Mode with IndexedDB persistence and BroadcastChannel cross-tab sync, then migrate into a live Socket.io room in one click."
      },
      {
        heading: "Multi-Provider AI Diagram Engine",
        body: "An in-app switcher lets users generate mind maps, flowcharts, sticky boards, and system architectures across Google Gemini, Groq, NVIDIA NIM, OpenRouter, DeepSeek, local Ollama, or an offline procedural fallback—protected by IP rate limiting, caching, outbound pacing, and 404/503 circuit breakers."
      },
      {
        heading: "Voice Mesh & Room Governance",
        body: "Built-in WebRTC RTCPeerConnection audio mesh adds live speaking halos around cursors without an external call app. Server-stamped createdBy/lastModifiedBy attribution powers Blame Mode and an Activity Timeline, alongside host locks and a 15-second Vote-to-Clear consensus."
      }
    ]
  },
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
    sections: [
      {
        heading: "Smart Model Routing & FAISS RAG",
        body: "SYNAPSE routes prompts across specialized local Ollama models—Qwen2.5 7B for reasoning, DeepSeek-Coder for software tasks, and Llama 3.2 3B for fast casual queries—backed by FAISS vector search with out-of-domain rejection and optional internet deep search."
      },
      {
        heading: "Multimodal Hub & Sandbox",
        body: "The platform integrates Llava for image analysis, Whisper and Qwen-TTS for voice transcription and speech synthesis, PDF parsing/report generation, and an isolated JavaScript/Python execution sandbox streamed over Socket.IO and Express."
      }
    ]
  },
  {
    slug: "vaani",
    projectSlug: "vaani",
    type: "Project",
    title: "Vaani: Real-Time Messaging Across Web, Express & Mobile",
    summary:
      "Building 1-to-1 and group messaging with presence, read receipts, media/voice sharing, and friend discovery using Express, Socket.IO, and React.",
    tag: "Full-Stack",
    readTime: "3 min read",
    repoUrl: "https://github.com/PARASMANI-KHUNTE/Vaani",
    liveUrl: "https://vaani-11o3.onrender.com",
    sections: [
      {
        heading: "Core Messaging & Presence",
        body: "Vaani (Canvas Chat) is a real-time messaging platform structured into server/ (Express + Socket.IO), web/ (React + Vite), and mobile/ (React Native / Expo). It supports 1-to-1 and group chats, typing indicators, online presence, and read/delivered states."
      },
      {
        heading: "Media, Social & Group Controls",
        body: "Users can share images, video, files, and voice notes (backed by Cloudinary), react and reply to messages, manage friend requests and blocking, and administer group invites and account profile controls with MongoDB, JWT, and Google auth."
      }
    ]
  },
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
    sections: [
      {
        heading: "Ranking Engine & Concurrency",
        body: "EliteBoards computes live rankings using Redis Sorted Sets (ZSets) with composite scoring and deterministic timestamp tie-breaking. A distributed Redis SETNX idempotency mutex prevents duplicate submissions, and an active circuit breaker falls back to MongoDB aggregation pipelines if Redis is unreachable."
      },
      {
        heading: "Cross-Platform Clients & CI/CD",
        body: "The workspace pairs an Express 5 REST + Socket.IO backend with a React 19 + Vite web portal and an Expo mobile app with offline JSON caching, backed by GitHub Actions CI, CD, and CodeQL security workflows."
      }
    ]
  },

  // INTERNSHIP BLOGS (grounded in verified resume & certificates)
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
    sections: [
      {
        heading: "Role & Deliverables",
        body: "As a Technical Intern at Hybrowlabs Technologies (Feb 2025 – Apr 2025, Pune, Remote), I built and delivered client-facing React modules integrated with backend REST APIs."
      },
      {
        heading: "Live GPS-Tracking Prototype",
        body: "I also built a GPS-tracking prototype that ingested live location feeds and displayed real-time position updates on a web dashboard."
      }
    ]
  },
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
    sections: [
      {
        heading: "Full-Stack & Mobile Delivery",
        body: "During my internship at Akkuraa IT Services (Jan 2025 – Feb 2025, Bangalore, Remote), I built and deployed a full-stack MERN application with REST APIs and React Native interfaces."
      },
      {
        heading: "Deployment & Release Workflows",
        body: "I handled production deployments on Render and Vercel, including environment variable configuration and release workflows."
      }
    ]
  },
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
    sections: [
      {
        heading: "Fintech Frontend & API Integration",
        body: "As an SDE Intern at Bluestock Fintech (Nov 2024 – Dec 2024, Pune, Remote), I integrated secure REST APIs into React frontend components to support reliable data flow and user authentication workflows."
      }
    ]
  },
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
    sections: [
      {
        heading: "Building Photoshare",
        body: "As a Full Stack Intern at Elite Tech (Oct 2024 – Nov 2024, Delhi, Remote), I developed Photoshare, a full-stack social platform featuring JWT authentication, Firebase image uploads, and real-time content sharing."
      }
    ]
  }
];
