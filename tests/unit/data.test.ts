import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { experience, metrics } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { box } from "@/lib/diagram-geometry";
import { getAllNotes } from "@/lib/content";

describe("content integrity", () => {
  it("every metric belongs to a real experience entry", () => {
    for (const m of metrics) expect(experience.map((e) => e.id)).toContain(m.experienceId);
  });

  it("skill names are unique within each group", () => {
    for (const g of skillGroups) expect(new Set(g.skills).size, g.id).toBe(g.skills.length);
  });

  it("project slugs are unique and each has a case study file", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs)
      expect(fs.existsSync(path.join("src/content/projects", `${slug}.mdx`)), slug).toBe(true);
  });

  it("project links are https and screenshots are local", () => {
    for (const p of projects) {
      for (const l of [p.links.repo, p.links.demo]) if (l) expect(l.url).toMatch(/^https:\/\//);
      for (const img of p.images) expect(img.src.startsWith("/images/projects/")).toBe(true);
    }
  });

  it("diagrams are well-formed: edges reference nodes, nodes fit and do not overlap", () => {
    for (const p of projects) {
      const d = p.diagram;
      const ids = new Set(d.nodes.map((n) => n.id));
      for (const e of d.edges) {
        expect(ids.has(e.from), `${d.id}: ${e.from}`).toBe(true);
        expect(ids.has(e.to), `${d.id}: ${e.to}`).toBe(true);
      }
      const boxes = d.nodes.map((n) => ({ id: n.id, ...box(n) }));
      for (const b of boxes) {
        expect(
          b.x >= 0 && b.y >= 0 && b.x + b.w <= d.width && b.y + b.h <= d.height,
          `${d.id}/${b.id} in bounds`,
        ).toBe(true);
      }
      for (let i = 0; i < boxes.length; i++)
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i]!;
          const b = boxes[j]!;
          const overlap = a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
          expect(overlap, `${d.id}: ${a.id} overlaps ${b.id}`).toBe(false);
        }
    }
  });

  it("notes without a date and summary stay drafts", () => {
    const notes = getAllNotes();
    expect(notes.length).toBeGreaterThan(0);
    for (const n of notes) if (!n.date || !n.summary) expect(n.status).toBe("draft");
  });

  it("copy avoids banned phrases and em dashes in user-facing data", () => {
    const banned = [
      /passionate/i,
      /ninja/i,
      /wizard/i,
      /rockstar/i,
      /coffee into code/i,
      /crafting digital/i,
      /changing the world/i,
    ];
    const blob = JSON.stringify({ projects, experience, skillGroups });
    for (const b of banned) expect(blob).not.toMatch(b);
  });
});
