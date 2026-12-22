import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getRouteMeta } from "./src/data/seo.js";
import { blogs } from "./src/data/blogs.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const toAbsolute = (p) => path.resolve(__dirname, p);

const template = fs.readFileSync(toAbsolute("dist/index.html"), "utf-8");
const { render } = await import("./dist-ssr/entry-server.js");

const escapeAttr = (str) =>
  str.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function injectRouteMeta(html, url) {
  const meta = getRouteMeta(url);
  const title = escapeAttr(meta.title);
  const description = escapeAttr(meta.description);
  const canonical = escapeAttr(meta.canonical);

  return html
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta name="twitter:url" content=")[^"]*(")/, `$1${canonical}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${description}$2`);
}

// Authoritative routes to prerender
const routesToPrerender = [
  "/",
  "/projects",
  "/projects/zuvo",
  "/projects/kimiko",
  "/projects/mycircle",
  "/projects/whiteboard",
  "/experience",
  "/education",
  "/skills",
  "/blogs",
  ...blogs.map((b) => `/blogs/${b.slug}`)
];

console.log("⚡ Pre-rendering routes for crawlers and SEO...");

for (const url of routesToPrerender) {
  try {
    const appHtml = render(url);
    const html = injectRouteMeta(template.replace("<!--app-html-->", appHtml), url);

    let filePath;
    if (url === "/") {
      filePath = toAbsolute("dist/index.html");
    } else {
      const dirPath = toAbsolute(`dist${url}`);
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
      }
      filePath = path.join(dirPath, "index.html");
    }

    fs.writeFileSync(filePath, html);
    console.log(`✓ Prerendered ${url} -> ${filePath}`);
  } catch (err) {
    console.error(`✗ Error prerendering ${url}:`, err);
  }
}

console.log("✅ Static pre-rendering completed successfully!");
