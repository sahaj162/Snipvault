export const LANGUAGE_META = {
  javascript: { label: "JavaScript", color: "#F0B429" },
  typescript: { label: "TypeScript", color: "#7DD3FC" },
  python: { label: "Python", color: "#A3E635" },
  go: { label: "Go", color: "#4FD1C5" },
  java: { label: "Java", color: "#FDA4AF" },
  csharp: { label: "C#", color: "#C4B5FD" },
  cpp: { label: "C++", color: "#93C5FD" },
  c: { label: "C", color: "#93C5FD" },
  rust: { label: "Rust", color: "#F97316" },
  ruby: { label: "Ruby", color: "#FB7185" },
  php: { label: "PHP", color: "#A78BFA" },
  html: { label: "HTML", color: "#FCA5A5" },
  css: { label: "CSS", color: "#67E8F9" },
  sql: { label: "SQL", color: "#FBBF24" },
  bash: { label: "Bash", color: "#94A3B8" },
  json: { label: "JSON", color: "#FDE68A" },
  yaml: { label: "YAML", color: "#BEF264" },
  markdown: { label: "Markdown", color: "#CBD5E1" },
  other: { label: "Other", color: "#8B90A3" },
};

export function languageLabel(value) {
  return LANGUAGE_META[value]?.label || value;
}

export function languageColor(value) {
  return LANGUAGE_META[value]?.color || "#8B90A3";
}
