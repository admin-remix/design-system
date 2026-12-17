import { jsxs, jsx } from 'react/jsx-runtime';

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
function Icon({ children, width = 16, height = 16, ...props }) {
  return /* @__PURE__ */ jsx(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width,
      height,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      ...props,
      children
    }
  );
}
function InboxIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }),
    /* @__PURE__ */ jsx("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" })
  ] });
}
function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  compact = false,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      "data-slot": "empty-state",
      className: cn("ar-r-state", compact && "ar-r-state--compact", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx("div", { className: "ar-r-state__icon", "aria-hidden": "true", children: icon ?? /* @__PURE__ */ jsx(InboxIcon, { width: 22, height: 22 }) }),
        /* @__PURE__ */ jsx("h3", { className: "ar-r-state__title", children: title }),
        description ? /* @__PURE__ */ jsx("p", { className: "ar-r-state__description", children: description }) : null,
        action || secondaryAction ? /* @__PURE__ */ jsxs("div", { className: "ar-r-state__actions", children: [
          action,
          secondaryAction
        ] }) : null
      ]
    }
  );
}

export { EmptyState };
