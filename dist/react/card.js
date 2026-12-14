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
function Card({ padding = "none", className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "card",
      "data-padding": padding,
      className: cn("ar-r-card", padding !== "none" && `ar-r-card--pad-${padding}`, className),
      ...props
    }
  );
}
function CardHeader({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "card-header", className: cn("ar-r-card__header", className), ...props });
}
function CardTitle({ className, ...props }) {
  return /* @__PURE__ */ jsx("h3", { "data-slot": "card-title", className: cn("ar-r-card__title", className), ...props });
}
function CardDescription({ className, ...props }) {
  return /* @__PURE__ */ jsx("p", { "data-slot": "card-description", className: cn("ar-r-card__description", className), ...props });
}
function CardAction({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "card-action", className: cn("ar-r-card__action", className), ...props });
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "card-content", className: cn("ar-r-card__content", className), ...props });
}
function CardFooter({ className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "card-footer", className: cn("ar-r-card__footer", className), ...props });
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
