import "dotenv/config";
import express from "express";
import cors from "cors";
import snippetsRouter from "./routes/snippets.js";
import collectionsRouter from "./routes/collections.js";
import { LANGUAGES } from "./constants.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/languages", (req, res) => {
  res.json(LANGUAGES);
});

app.use("/api/snippets", snippetsRouter);
app.use("/api/collections", collectionsRouter);

// Fallback 404 for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not found." });
});

// Basic error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(PORT, () => {
  console.log(`SnipVault API listening on http://localhost:${PORT}`);
});
