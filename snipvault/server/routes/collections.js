import { Router } from "express";
import { prisma } from "../db.js";

const router = Router();

// GET /api/collections
router.get("/", async (req, res, next) => {
  try {
    const collections = await prisma.collection.findMany({
      include: { _count: { select: { snippets: true } } },
      orderBy: { createdAt: "asc" },
    });
    res.json(
      collections.map((c) => ({
        id: c.id,
        name: c.name,
        description: c.description,
        createdAt: c.createdAt,
        snippetCount: c._count.snippets,
      }))
    );
  } catch (err) {
    next(err);
  }
});

// GET /api/collections/:id
router.get("/:id", async (req, res, next) => {
  try {
    const collection = await prisma.collection.findUnique({ where: { id: req.params.id } });
    if (!collection) return res.status(404).json({ error: "Collection not found." });
    res.json(collection);
  } catch (err) {
    next(err);
  }
});

// POST /api/collections
router.post("/", async (req, res, next) => {
  try {
    if (!req.body.name || !String(req.body.name).trim()) {
      return res.status(400).json({ errors: ["Collection name is required."] });
    }

    const collection = await prisma.collection.create({
      data: {
        name: String(req.body.name).trim(),
        description: req.body.description ? String(req.body.description).trim() : "",
      },
    });
    res.status(201).json(collection);
  } catch (err) {
    next(err);
  }
});

// PUT /api/collections/:id
router.put("/:id", async (req, res, next) => {
  try {
    const existing = await prisma.collection.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ error: "Collection not found." });

    if (req.body.name !== undefined && !String(req.body.name).trim()) {
      return res.status(400).json({ errors: ["Collection name cannot be empty."] });
    }

    const data = {};
    if (req.body.name !== undefined) data.name = String(req.body.name).trim();
    if (req.body.description !== undefined) data.description = String(req.body.description).trim();

    const collection = await prisma.collection.update({ where: { id: req.params.id }, data });
    res.json(collection);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/collections/:id
router.delete("/:id", async (req, res, next) => {
  try {
    const existing = await prisma.collection.findUnique({ where: { id: req.params.id } });
    if (!existing) return res.status(404).json({ error: "Collection not found." });

    // Unassign any snippets that belonged to this collection rather than
    // deleting them — deleting a collection shouldn't destroy snippets.
    // (onDelete: SetNull on the schema relation already does this at the
    // DB level, but we do it explicitly first so SQLite's FK pragma
    // ordering never bites us.)
    await prisma.snippet.updateMany({
      where: { collectionId: req.params.id },
      data: { collectionId: null },
    });

    const removed = await prisma.collection.delete({ where: { id: req.params.id } });
    res.json(removed);
  } catch (err) {
    next(err);
  }
});

export default router;
