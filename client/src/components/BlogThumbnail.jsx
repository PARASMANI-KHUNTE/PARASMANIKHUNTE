import React from "react";
import { Briefcase, Compass, Cpu, Layers } from "lucide-react";

const BlogThumbnail = ({ post }) => {
  const screenshot = Array.isArray(post.screenshots) && post.screenshots[0]?.src;

  if (screenshot) {
    return (
      <div className="relative aspect-video w-full overflow-hidden border-b border-gray-200 dark:border-gray-700/80 bg-gray-900">
        <img
          src={screenshot}
          alt={post.screenshots[0].caption || post.title}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  const palette =
    post.type === "Journey"
      ? {
          bg: "from-sky-950 via-slate-900 to-indigo-950",
          accent: "#38bdf8",
          glow: "rgba(56, 189, 248, 0.22)",
          Icon: Compass,
          label: "CAREER & ACADEMICS"
        }
      : post.type === "Internship"
      ? {
          bg: "from-emerald-950 via-slate-900 to-teal-950",
          accent: "#34d399",
          glow: "rgba(52, 211, 153, 0.22)",
          Icon: Briefcase,
          label: "INTERNSHIP"
        }
      : post.tag?.includes("AI")
      ? {
          bg: "from-amber-950 via-slate-900 to-orange-950",
          accent: "#fbbf24",
          glow: "rgba(251, 191, 36, 0.22)",
          Icon: Cpu,
          label: "AI & SYSTEMS"
        }
      : {
          bg: "from-slate-900 via-gray-900 to-zinc-900",
          accent: "#f59e0b",
          glow: "rgba(245, 158, 11, 0.22)",
          Icon: Layers,
          label: "ENGINEERING"
        };

  const Icon = palette.Icon;

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden border-b border-gray-200 dark:border-gray-700/80 bg-gradient-to-br ${palette.bg} flex items-center justify-center p-5`}
    >
      {/* Subtle geometric grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${post.slug}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke={palette.accent} strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${post.slug})`} />
      </svg>

      {/* Ambient radial glow */}
      <div
        className="absolute -right-8 -top-8 h-36 w-36 rounded-full blur-2xl"
        style={{ background: palette.glow }}
      />
      <div
        className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full blur-2xl"
        style={{ background: palette.glow }}
      />

      {/* Center badge */}
      <div className="relative z-10 flex flex-col items-center text-center gap-2.5">
        <div
          className="flex h-12 w-12 items-center justify-center rounded-2xl border bg-slate-950/70 backdrop-blur-sm"
          style={{ borderColor: `${palette.accent}55`, color: palette.accent }}
        >
          <Icon className="h-6 w-6" />
        </div>
        <span
          className="text-[10px] font-bold tracking-[0.18em] uppercase px-2.5 py-0.5 rounded-full border bg-slate-950/60"
          style={{ borderColor: `${palette.accent}40`, color: palette.accent }}
        >
          {palette.label}
        </span>
      </div>
    </div>
  );
};

export default BlogThumbnail;
