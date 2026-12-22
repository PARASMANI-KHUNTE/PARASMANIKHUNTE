import React from "react";
import {
  Activity,
  BookOpenCheck,
  Bot,
  Boxes,
  CheckCircle2,
  Container,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Leaf,
  Route,
  Server,
  Terminal,
  Workflow,
  Zap
} from "lucide-react";

const SKILL_ICON_MAP = {
  "Node.js": Server,
  TypeScript: FileCode2,
  Express: Route,
  FastAPI: Zap,
  PostgreSQL: Database,
  MongoDB: Leaf,
  Redis: Layers,
  RAG: BookOpenCheck,
  Qdrant: Boxes,
  Ollama: Bot,
  "Celery/BullMQ": Workflow,
  Docker: Container,
  "GitHub Actions": GitBranch,
  OpenTelemetry: Activity,
  Linux: Terminal
};

const SkillIcon = ({ skill, className = "w-4 h-4 text-amber-500 shrink-0" }) => {
  const Icon = SKILL_ICON_MAP[skill] || CheckCircle2;
  return <Icon className={className} aria-hidden="true" />;
};

export default SkillIcon;
