// Lightweight, dependency-free syntax checking. This isn't a real compiler
// for every language — for JS and JSON we get a real parser for free via
// the browser; for everything else we fall back to a bracket/quote balance
// heuristic, which catches the most common copy-paste mistakes (a missing
// closing brace, an unclosed string) without needing a language-specific
// parser bundled for every option in the dropdown.

const OPENERS = { "(": ")", "[": "]", "{": "}" };
const CLOSERS = { ")": "(", "]": "[", "}": "{" };

function checkBalance(code) {
  const stack = [];
  let inString = null;

  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const prev = code[i - 1];

    if (inString) {
      if (ch === inString && prev !== "\\") inString = null;
      continue;
    }

    if (ch === '"' || ch === "'" || ch === "`") {
      inString = ch;
      continue;
    }

    if (OPENERS[ch]) {
      stack.push(ch);
    } else if (CLOSERS[ch]) {
      if (stack.pop() !== CLOSERS[ch]) {
        return { valid: false, message: `Unmatched "${ch}" — check your brackets.` };
      }
    }
  }

  if (inString) {
    return { valid: false, message: `Unclosed string starting with ${inString}` };
  }
  if (stack.length) {
    const open = stack[stack.length - 1];
    return { valid: false, message: `Unclosed "${open}" — missing a closing "${OPENERS[open]}".` };
  }
  return { valid: true, message: null };
}

export function validateSyntax(code, language) {
  if (!code || !code.trim()) return { valid: true, message: null };

  if (language === "json") {
    try {
      JSON.parse(code);
      return { valid: true, message: null };
    } catch (err) {
      return { valid: false, message: `Invalid JSON — ${err.message}` };
    }
  }

  if (language === "javascript") {
    try {
      // eslint-disable-next-line no-new-func
      new Function(code);
      return { valid: true, message: null };
    } catch (err) {
      return { valid: false, message: `Syntax error — ${err.message}` };
    }
  }

  // No real parser available for this language in the browser — fall back
  // to the balance heuristic. It won't catch everything, but it catches
  // the common case.
  return checkBalance(code);
}
