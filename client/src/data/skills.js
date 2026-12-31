export const skillGroups = [
  {
    category: "Full-Stack & Backend",
    skills: ["Node.js", "TypeScript", "Express", "React", "React Native", "FastAPI", "PostgreSQL", "MongoDB", "Redis", "Socket.IO", "WebRTC"]
  },
  {
    category: "Applied AI & RAG",
    skills: ["LLM Pipelines", "RAG", "Qdrant", "Ollama", "Celery/BullMQ"]
  },
  {
    category: "Tooling & DevOps",
    skills: ["Docker", "GitHub Actions", "OpenTelemetry", "Linux"]
  }
];

export const allSkills = skillGroups.flatMap((group) => group.skills);
