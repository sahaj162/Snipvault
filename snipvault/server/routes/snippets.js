import { Router } from "express";
import { prisma } from "../db.js";
import { LANGUAGES } from "../constants.js";

const router = Router();

function normalizeTags(tags) {
  if (Array.isArray(tags)) {
    return tags.map((t) => String(t).trim().toLowerCase()).filter(Boolean);
  }
  if (typeof tags === "string") {
    return tags
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
  }
  return [];
}

function validateSnippetInput(body, { partial = false } = {}) {
  const errors = [];

  if (!partial || body.title !== undefined) {
    if (!body.title || !String(body.title).trim()) {
      errors.push("Title is required.");
    }
  }
  if (!partial || body.code !== undefined) {
    if (!body.code || !String(body.code).trim()) {
      errors.push("Code content is required.");
    }
  }
  if (body.language !== undefined && body.language && !LANGUAGES.includes(body.language)) {
    errors.push(`Language must be one of: ${LANGUAGES.join(", ")}`);
  }

  return errors;
}

// GET /api/snippets?search=&language=&tag=&collectionId=&starred=
router.get("/", async (req, res, next) => {
  try {
    const { search, language, tag, collectionId, starred } = req.query;
    const where = {};

    if (search) {
      const q = String(search);
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { code: { contains: q, mode: "insensitive" } },
      ];
    }
    if (language) where.language = language;
    if (collectionId) where.collectionId = collectionId;
    if (starred !== undefined) where.starred = starred === "true";
    if (tag) where.tags = { has: String(tag).toLowerCase() };

    const rows = await prisma.snippet.findMany({
      where,
      orderBy: { updatedAt: "desc" },
    });

    res.json(rows);
  } catch (err) {
    next(err);
  }
});

// GET /api/snippets/:id
router.get("/:id", async (req, res, next) => {
  try {
    const snippet = await prisma.snippet.findUnique({ where: { id: req.params.id } });
    if (!snippet) return res.status(404).json({ error: "Snippet not found." });
    res.json(snippet);
  } catch (err) {
    next(err);
  }
});

// POST /api/snippets
router.post("/", async (req, res, next) => {
  try {
    const errors = validateSnippetInput(req.body);
    if (errors.length) return res.status(400).json({ errors });

    const snippet = await prisma.snippet.create({
      data: {
        title: String(req.body.title).trim(),
        description: req.body.description ? String(req.body.description).trim() : "",
        code: String(req.body.code),
        language: req.body.language || "other",
        tags: normalizeTags(req.body.tags),
        starred: Boolean(req.body.starred) || false,
        collectionId: req.body.collectionId || null,
      },
    });

    res.status(201).json(snippet);
  } catch (err) {
    next(err);
  }
});

// PUT /api/snippets/:id
router.put("/:id", async (req, res, next) => {
  try {
    const existing = await prisma.snippet.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ error: "Snippet not found." });

    const errors = validateSnippetInput(req.body, { partial: true });
    if (errors.length) return res.status(400).json({ errors });

    const data = {};
    if (req.body.title !== undefined) data.title = String(req.body.title).trim();
    if (req.body.description !== undefined) data.description = String(req.body.description).trim();
    if (req.body.code !== undefined) data.code = String(req.body.code);
    if (req.body.language !== undefined) data.language = req.body.language;
    if (req.body.tags !== undefined) data.tags = normalizeTags(req.body.tags);
    if (req.body.collectionId !== undefined) data.collectionId = req.body.collectionId;
    if (req.body.starred !== undefined) data.starred = Boolean(req.body.starred);

    const snippet = await prisma.snippet.update({ where: { id: req.params.id }, data });
    res.json(snippet);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/snippets/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const existing = await prisma.snippet.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ error: "Snippet not found." });

    const removed = await prisma.snippet.delete({ where: { id: req.params.id } });
    res.json(removed);
  } catch (err) {
    next(err);
  }
});

// POST /api/snippets/:id/star
router.post("/:id/star", async (req, res, next) => {
  try {
    const existing = await prisma.snippet.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ error: "Snippet not found." });

    const snippet = await prisma.snippet.update({
      where: { id: req.params.id },
      data: { starred: true },
    });
    res.json(snippet);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/snippets/:id/star
router.delete("/:id/star", async (req, res, next) => {
  try {
    const existing = await prisma.snippet.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ error: "Snippet not found." });

    const snippet = await prisma.snippet.update({
      where: { id: req.params.id },
      data: { starred: false },
    });
    res.json(snippet);
  } catch (err) {
    next(err);
  }
});

export default router;
