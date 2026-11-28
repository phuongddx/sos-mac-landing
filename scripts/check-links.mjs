#!/usr/bin/env node
/**
 * Internal link checker for a static site with no server.
 *
 * Verifies, offline:
 *  - every href/src in the tracked HTML pages points at a file that exists
 *    (directory links must contain an index.html),
 *  - same-page and cross-page anchors (#fragment) resolve to an id,
 *  - no empty href="#" links are left behind.
 *
 * External URLs (http/https/mailto/tel) are out of scope here.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname, resolve, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function findHtmlFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    if (entry.startsWith(".") || entry === "node_modules" || entry === "_site") continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...findHtmlFiles(full));
    else if (extname(entry) === ".html") out.push(full);
  }
  return out;
}

const pages = findHtmlFiles(root);
if (pages.length === 0) {
  console.error("No HTML pages found.");
  process.exit(1);
}

const anchorsByPage = new Map();
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const anchors = new Set();
  for (const m of html.matchAll(/\sid=["']([^"']+)["']/g)) anchors.add(m[1]);
  for (const m of html.matchAll(/\sname=["']([^"']+)["']/g)) anchors.add(m[1]);
  anchorsByPage.set(page, anchors);
}

const errors = [];
for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const rel = (s) => (s === "" ? "." : s);
  for (const m of html.matchAll(/(?:href|src)=["']([^"']*)["']/g)) {
    const ref = m[1].trim();
    if (/^(https?:|mailto:|tel:|data:)/i.test(ref)) continue;

    if (ref === "#") {
      errors.push(`${rel(join("site", page.slice(root.length + 1)))}: empty href="#"`);
      continue;
    }

    const [rawPath, fragment] = ref.split("#");
    if (ref.startsWith("#")) {
      if (!anchorsByPage.get(page).has(fragment)) {
        errors.push(`${page.slice(root.length + 1)}: #${fragment} does not exist on the page`);
      }
      continue;
    }

    const decoded = decodeURIComponent(rawPath);
    const target = resolve(dirname(page), decoded);
    let targetPage = null;
    try {
      const st = statSync(target);
      if (st.isDirectory()) {
        targetPage = join(target, "index.html");
        if (!statSync(targetPage).isFile()) {
          errors.push(`${page.slice(root.length + 1)}: ${ref} has no index.html`);
          continue;
        }
      } else {
        targetPage = target;
      }
    } catch {
      errors.push(`${page.slice(root.length + 1)}: ${ref} not found`);
      continue;
    }

    if (fragment && anchorsByPage.has(targetPage)) {
      if (!anchorsByPage.get(targetPage).has(fragment)) {
        errors.push(`${page.slice(root.length + 1)}: #${fragment} not found in ${targetPage.slice(root.length + 1)}`);
      }
    }
  }
}

if (errors.length) {
  console.error(`Internal link check failed (${errors.length} problem${errors.length === 1 ? "" : "s"}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Internal link check passed: ${pages.length} page${pages.length === 1 ? "" : "s"}, all internal links resolve.`);
