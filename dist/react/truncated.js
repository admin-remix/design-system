import { jsx } from 'react/jsx-runtime';

// react/lib/cn.ts
function cn(...inputs) {
  let out = "";
  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === "string" || typeof input === "number") {
      if (out) out += " ";
      out += String(input);
    } else if (Array.isArray(input)) {
      const nested = cn(...input);
      if (nested) {
        if (out) out += " ";
        out += nested;
      }
    } else if (typeof input === "object") {
      for (const [key, value] of Object.entries(input)) {
        if (value) {
          if (out) out += " ";
          out += key;
        }
      }
    }
  }
  return out;
}
function Truncated({ children, tip, title, className, ...props }) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      "data-slot": "truncated",
      title: tip ?? title,
      className: cn("ar-r-truncated", className),
      ...props,
      children
    }
  );
}

export { Truncated };
