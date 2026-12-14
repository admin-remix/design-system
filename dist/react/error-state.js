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
function AlertCircleIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ jsx("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
    /* @__PURE__ */ jsx("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
  ] });
}
function ErrorState({
  icon,
  title = "Something went wrong",
  description = "We could not load this section. Try again or return to the previous page.",
  details,
  action,
  secondaryAction,
  compact = false,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      "data-slot": "error-state",
      role: "alert",
      className: cn("ar-r-state ar-r-state--error", compact && "ar-r-state--compact", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx("div", { className: "ar-r-state__icon ar-r-state__icon--error", "aria-hidden": "true", children: icon ?? /* @__PURE__ */ jsx(AlertCircleIcon, { width: 22, height: 22 }) }),
        /* @__PURE__ */ jsx("h3", { className: "ar-r-state__title", children: title }),
        description ? /* @__PURE__ */ jsx("p", { className: "ar-r-state__description", children: description }) : null,
        details ? /* @__PURE__ */ jsx("pre", { className: "ar-r-state__details", children: details }) : null,
        action || secondaryAction ? /* @__PURE__ */ jsxs("div", { className: "ar-r-state__actions", children: [
          action,
          secondaryAction
        ] }) : null
      ]
    }
  );
}

export { ErrorState };
