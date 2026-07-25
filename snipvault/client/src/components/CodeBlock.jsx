import { useEffect, useRef } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-css";
import "prismjs/components/prism-markup-templating";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-csharp";
import "prismjs/components/prism-python";
import "prismjs/components/prism-go";
import "prismjs/components/prism-java";
import "prismjs/components/prism-rust";
import "prismjs/components/prism-ruby";
import "prismjs/components/prism-php";
import "prismjs/components/prism-sql";
import "prismjs/components/prism-yaml";
import "prismjs/components/prism-bash";
import "prismjs/components/prism-markdown";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-json";

// Maps SnipVault's language dropdown values to Prism grammar names.
const PRISM_LANGUAGE = {
  javascript: "javascript",
  typescript: "typescript",
  python: "python",
  go: "go",
  java: "java",
  csharp: "csharp",
  cpp: "cpp",
  c: "c",
  rust: "rust",
  ruby: "ruby",
  php: "php",
  html: "markup",
  css: "css",
  sql: "sql",
  bash: "bash",
  json: "json",
  yaml: "yaml",
  markdown: "markdown",
  other: "none",
};

export default function CodeBlock({ code, language, maxLines }) {
  const ref = useRef(null);
  const grammarName = PRISM_LANGUAGE[language] || "none";
  const grammar = Prism.languages[grammarName];

  useEffect(() => {
    if (ref.current && grammar) {
      Prism.highlightElement(ref.current);
    }
  }, [code, grammarName, grammar]);

  const displayCode = maxLines
    ? code.split("\n").slice(0, maxLines).join("\n")
    : code;
  const truncated = maxLines && code.split("\n").length > maxLines;

  return (
    <pre className="!bg-transparent m-0 p-0 overflow-x-auto">
      <code
        ref={ref}
        className={grammar ? `language-${grammarName}` : ""}
      >
        {displayCode}
      </code>
      {truncated && <span className="text-faint">{"\n\u22ef"}</span>}
    </pre>
  );
}
