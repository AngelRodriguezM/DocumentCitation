const { useEffect, useMemo, useRef, useState } = React;

const fallbackGraph = {
  nodes: [
    { id: "doc-1", title: "Neural Summarization Review", category: "Paper" },
    { id: "doc-2", title: "Transformer Foundations", category: "Paper" },
    { id: "doc-3", title: "Project Spec v2", category: "Internal" },
    { id: "doc-4", title: "Meeting Notes - Jan", category: "Notes" }
  ],
  links: [
    { source: "doc-1", target: "doc-2", label: "builds-on" },
    { source: "doc-3", target: "doc-1", label: "references" },
    { source: "doc-4", target: "doc-3", label: "summarizes" }
  ]
};

function CitationGraphApp() {
  const [graph, setGraph] = useState({ nodes: [], links: [] });
  const [selectedId, setSelectedId] = useState(null);
  const [error, setError] = useState("");
  const frameRef = useRef(null);

  useEffect(() => {
    fetch("/api/graph")
      .then((res) => res.json())
      .then((data) => {
        const seeded = {
          nodes: data.nodes.map((n, i) => ({
            ...n,
            x: 100 + (i % 3) * 200,
            y: 100 + Math.floor(i / 3) * 180,
            vx: 0,
            vy: 0
          })),
          links: data.links
        };
        setGraph(seeded);
      })
      .catch(() => {
        setError("Failed to load graph data. Showing fallback demo graph.");
        const seeded = {
          nodes: fallbackGraph.nodes.map((n, i) => ({
            ...n,
            x: 100 + (i % 3) * 200,
            y: 100 + Math.floor(i / 3) * 180,
            vx: 0,
            vy: 0
          })),
          links: fallbackGraph.links
        };
        setGraph(seeded);
      });
  }, []);

  const selectedNode = useMemo(
    () => graph.nodes.find((n) => n.id === selectedId) || null,
    [graph.nodes, selectedId]
  );

  useEffect(() => {
    if (!graph.nodes.length) return undefined;

    const tick = () => {
      setGraph((current) => {
        const nodes = current.nodes.map((n) => ({ ...n }));
        const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

        for (const link of current.links) {
          const a = byId[link.source];
          const b = byId[link.target];
          if (!a || !b) continue;

          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const distance = Math.hypot(dx, dy) || 1;
          const desired = 170;
          const force = (distance - desired) * 0.0014;

          const fx = (dx / distance) * force;
          const fy = (dy / distance) * force;

          a.vx += fx;
          a.vy += fy;
          b.vx -= fx;
          b.vy -= fy;
        }

        for (const node of nodes) {
          node.vx *= 0.91;
          node.vy *= 0.91;
          node.x = Math.max(60, Math.min(860, node.x + node.vx));
          node.y = Math.max(60, Math.min(700, node.y + node.vy));
        }

        return { ...current, nodes };
      });

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [graph.links, graph.nodes.length]);

  return React.createElement(
    "div",
    { className: "layout" },
    React.createElement(
      "div",
      { className: "canvas-wrap" },
      React.createElement(
        "svg",
        { viewBox: "0 0 900 760", role: "img", "aria-label": "Citation network" },
        graph.links.map((link, i) => {
          const source = graph.nodes.find((n) => n.id === link.source);
          const target = graph.nodes.find((n) => n.id === link.target);
          if (!source || !target) return null;

          return React.createElement("line", {
            key: `${link.source}-${link.target}-${i}`,
            x1: source.x,
            y1: source.y,
            x2: target.x,
            y2: target.y,
            stroke: "#4b5563",
            "stroke-width": 2
          });
        }),
        graph.nodes.map((node) =>
          React.createElement(
            "g",
            {
              key: node.id,
              onClick: () => setSelectedId(node.id),
              style: { cursor: "pointer" }
            },
            React.createElement("circle", {
              cx: node.x,
              cy: node.y,
              r: selectedId === node.id ? 30 : 24,
              fill: selectedId === node.id ? "#f59e0b" : "#3b82f6"
            }),
            React.createElement(
              "text",
              {
                x: node.x,
                y: node.y + 4,
                fill: "#e5e7eb",
                "font-size": 10,
                "text-anchor": "middle"
              },
              node.title.slice(0, 14)
            )
          )
        )
      )
    ),
    React.createElement(
      "aside",
      { className: "panel" },
      React.createElement("h2", null, "Document Citation Graph"),
      React.createElement(
        "p",
        { className: "muted" },
        "This starter visualizes documents as nodes and citations as connecting links (Obsidian-style map)."
      ),
      error && React.createElement("p", { style: { color: "#f87171" } }, error),
      React.createElement("p", null, `Nodes: ${graph.nodes.length}`),
      React.createElement("p", null, `Links: ${graph.links.length}`),
      selectedNode
        ? React.createElement(
            React.Fragment,
            null,
            React.createElement("h3", null, selectedNode.title),
            React.createElement("span", { className: "chip" }, selectedNode.category),
            React.createElement(
              "p",
              { className: "muted" },
              "Tip: next step is to add create/edit forms and persist to MongoDB."
            )
          )
        : React.createElement(
            "p",
            { className: "muted" },
            "Click a node to inspect document metadata."
          )
    )
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(CitationGraphApp));
