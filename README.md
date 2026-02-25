# Document Citation Graph (MERN-ready starter)

This repository now includes a runnable starter app that visualizes document citations as a graph (nodes + links), similar to an Obsidian local graph view.

## What is implemented

- **Backend (Node + Express):**
  - Serves graph data at `/api/graph`
  - Also exposes `/api/documents`, `/api/citations`, and `/api/health`
  - Serves frontend static files from `client/`
- **Frontend (React in browser):**
  - Renders an interactive graph in SVG
  - Shows documents as bubble nodes and citations as edges
  - Side panel with selected node details
- **MERN path prepared:**
  - `mongoose` dependency added
  - `server/models/Document.js` includes a schema that supports citations

## Run locally

```bash
npm install
npm run dev
```

Open: `http://localhost:3000`

## Suggested next steps (toward full MERN)

1. Replace `server/data/sampleGraph.js` with MongoDB-backed queries via `Document` model.
2. Add create/edit/delete endpoints for documents and citations.
3. Migrate frontend to a dedicated React app (`Vite` or `Next.js`) with reusable graph components.
4. Add auth + workspaces so teams can map citations per project.
5. Add filters (by tag/date/type) and clustering layout.
