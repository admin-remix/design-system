import { jsx, jsxs } from 'react/jsx-runtime';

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
function Badge({ variant = "neutral", size = "md", className, ...props }) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      "data-slot": "badge",
      "data-variant": variant,
      "data-size": size,
      className: cn("ar-r-badge", `ar-r-badge--${variant}`, `ar-r-badge--${size}`, className),
      ...props
    }
  );
}
function StatusPill({
  variant = "neutral",
  size = "md",
  dot = true,
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    "span",
    {
      "data-slot": "status-pill",
      "data-variant": variant,
      "data-size": size,
      className: cn("ar-r-status-pill", `ar-r-badge--${variant}`, `ar-r-badge--${size}`, className),
      ...props,
      children: [
        dot ? /* @__PURE__ */ jsx("span", { className: "ar-r-status-pill__dot", "aria-hidden": "true" }) : null,
        /* @__PURE__ */ jsx("span", { children })
      ]
    }
  );
}

export { Badge, StatusPill };
