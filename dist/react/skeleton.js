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
function Skeleton({ circle = false, className, ...props }) {
  return /* @__PURE__ */ jsx(
    "div",
    {
      "data-slot": "skeleton",
      "aria-hidden": "true",
      className: cn("ar-r-skeleton", circle && "ar-r-skeleton--circle", className),
      ...props
    }
  );
}
function SkeletonText({ lines = 3, className, ...props }) {
  return /* @__PURE__ */ jsx("div", { "data-slot": "skeleton-text", "aria-hidden": "true", className: cn("ar-r-skeleton-text", className), ...props, children: Array.from({ length: lines }, (_, index) => /* @__PURE__ */ jsx(
    Skeleton,
    {
      className: "ar-r-skeleton-text__line",
      style: { width: index === lines - 1 && lines > 1 ? "68%" : "100%" }
    },
    index
  )) });
}
function SkeletonTable({ rows = 6, columns = 5, className, ...props }) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      "data-slot": "skeleton-table",
      role: "status",
      "aria-label": "Loading table data",
      className: cn("ar-r-skeleton-table", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx("div", { className: "ar-r-skeleton-table__head", children: Array.from({ length: columns }, (_, c) => /* @__PURE__ */ jsx(Skeleton, { className: "ar-r-skeleton-table__cell ar-r-skeleton-table__cell--head" }, c)) }),
        Array.from({ length: rows }, (_, r) => /* @__PURE__ */ jsx("div", { className: "ar-r-skeleton-table__row", children: Array.from({ length: columns }, (_2, c) => /* @__PURE__ */ jsx(
          Skeleton,
          {
            className: "ar-r-skeleton-table__cell",
            style: { width: c === 0 ? "85%" : `${55 + (r * 17 + c * 23) % 35}%` }
          },
          c
        )) }, r))
      ]
    }
  );
}

export { Skeleton, SkeletonTable, SkeletonText };
