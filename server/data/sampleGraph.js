export const documents = [
  { id: "doc-1", title: "Neural Summarization Review", category: "Paper" },
  { id: "doc-2", title: "Transformer Foundations", category: "Paper" },
  { id: "doc-3", title: "Project Spec v2", category: "Internal" },
  { id: "doc-4", title: "Meeting Notes - Jan", category: "Notes" },
  { id: "doc-5", title: "Evaluation Checklist", category: "Template" },
  { id: "doc-6", title: "Release Plan", category: "Internal" }
];

export const citations = [
  { source: "doc-1", target: "doc-2", label: "builds-on" },
  { source: "doc-3", target: "doc-1", label: "references" },
  { source: "doc-4", target: "doc-3", label: "summarizes" },
  { source: "doc-6", target: "doc-5", label: "uses" },
  { source: "doc-6", target: "doc-3", label: "depends-on" },
  { source: "doc-5", target: "doc-2", label: "cites" }
];
