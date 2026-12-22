import { projects } from "./projects.js";
import { blogs } from "./blogs.js";

export const SITE_URL = "https://parasmanikhunte.onrender.com";

const DEFAULT_META = {
  title: "Parasmani Khunte | Backend / Full-Stack Developer",
  description:
    "I build scalable web and mobile applications with a strong focus on backend engineering, API architecture, distributed systems, and event-driven applications using Node.js, TypeScript, Python, and React Native.",
  path: "/"
};

const STATIC_ROUTE_META = {
  "/": DEFAULT_META,
  "/projects": {
    title: "Projects & Case Studies | Parasmani Khunte",
    description:
      "Architecture case studies, distributed microservices, local-first AI pipelines, and full-stack applications built by Parasmani Khunte.",
    path: "/projects"
  },
  "/experience": {
    title: "Experience | Parasmani Khunte",
    description:
      "Internship and software engineering experience across full-stack web, mobile, and backend API development.",
    path: "/experience"
  },
  "/education": {
    title: "Education & Certifications | Parasmani Khunte",
    description:
      "Academic background (MCA & BCA at Guru Ghasidas Vishwavidyalaya), hackathons, and certifications.",
    path: "/education"
  },
  "/skills": {
    title: "Technical Skills | Parasmani Khunte",
    description:
      "Backend, frontend, database, AI/ML, and infrastructure technologies used by Parasmani Khunte.",
    path: "/skills"
  },
  "/blogs": {
    title: "Blogs & Write-ups | Parasmani Khunte",
    description:
      "Engineering notes from Parasmani Khunte's distributed systems, AI, full-stack projects, and internships.",
    path: "/blogs"
  }
};

export function getRouteMeta(pathname) {
  const normalized = pathname !== "/" && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;

  if (STATIC_ROUTE_META[normalized]) {
    const meta = STATIC_ROUTE_META[normalized];
    if (normalized.startsWith("/blogs/")) {
    const slug = normalized.slice("/blogs/".length);
    const post = blogs.find((b) => b.slug === slug);
    if (post) {
      return {
        title: `${post.title} | Parasmani Khunte`,
        description: post.summary,
        path: `/blogs/${post.slug}`,
        canonical: `${SITE_URL}/blogs/${post.slug}`
      };
    }
  }

  return { ...meta, canonical: `${SITE_URL}${meta.path}` };
  }

  if (normalized.startsWith("/projects/")) {
    const slug = normalized.slice("/projects/".length);
    const project = projects.find((p) => p.slug === slug);
    if (project) {
      if (normalized.startsWith("/blogs/")) {
    const slug = normalized.slice("/blogs/".length);
    const post = blogs.find((b) => b.slug === slug);
    if (post) {
      return {
        title: `${post.title} | Parasmani Khunte`,
        description: post.summary,
        path: `/blogs/${post.slug}`,
        canonical: `${SITE_URL}/blogs/${post.slug}`
      };
    }
  }

  return {
        title: `${project.title} | Parasmani Khunte`,
        description: project.oneLiner,
        path: `/projects/${project.slug}`,
        canonical: `${SITE_URL}/projects/${project.slug}`
      };
    }
  }

  if (normalized.startsWith("/blogs/")) {
    const slug = normalized.slice("/blogs/".length);
    const post = blogs.find((b) => b.slug === slug);
    if (post) {
      return {
        title: `${post.title} | Parasmani Khunte`,
        description: post.summary,
        path: `/blogs/${post.slug}`,
        canonical: `${SITE_URL}/blogs/${post.slug}`
      };
    }
  }

  return {
    title: "Page Not Found | Parasmani Khunte",
    description: DEFAULT_META.description,
    path: normalized || "/",
    canonical: `${SITE_URL}${normalized || "/"}`
  };
}
