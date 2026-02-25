import express from "express";
import cors from "cors";
import { citations, documents } from "./data/sampleGraph.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("client"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "document-citation-graph" });
});

app.get("/api/graph", (_req, res) => {
  res.json({ nodes: documents, links: citations });
});

app.get("/api/documents", (_req, res) => {
  res.json(documents);
});

app.get("/api/citations", (_req, res) => {
  res.json(citations);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
