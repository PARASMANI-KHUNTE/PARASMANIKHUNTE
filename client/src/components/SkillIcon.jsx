import React from "react";
import { BookOpenCheck, CheckCircle2 } from "lucide-react";
import {
  siCelery,
  siDocker,
  siExpress,
  siFastapi,
  siGithubactions,
  siLinux,
  siMongodb,
  siNodedotjs,
  siOllama,
  siOpentelemetry,
  siPostgresql,
  siQdrant,
  siRedis,
  siTypescript
} from "simple-icons";

const BRAND_ICON_MAP = {
  "Node.js": siNodedotjs,
  TypeScript: siTypescript,
  Express: siExpress,
  FastAPI: siFastapi,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Redis: siRedis,
  Qdrant: siQdrant,
  Ollama: siOllama,
  "Celery/BullMQ": siCelery,
  Docker: siDocker,
  "GitHub Actions": siGithubactions,
  OpenTelemetry: siOpentelemetry,
  Linux: siLinux
};

const SkillIcon = ({ skill, className = "w-4 h-4 shrink-0" }) => {
  const brand = BRAND_ICON_MAP[skill];
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        role="img"
        aria-hidden="true"
        className={`${className} fill-current text-amber-500`}
        style={{ color: `#${brand.hex}` }}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  if (skill === "RAG") {
    return <BookOpenCheck className={`${className} text-amber-500`} aria-hidden="true" />;
  }

  return <CheckCircle2 className={`${className} text-amber-500`} aria-hidden="true" />;
};

export default SkillIcon;
