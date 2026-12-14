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
function PageHeader({
  title,
  description,
  breadcrumbs,
  badge,
  actions,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("header", { "data-slot": "page-header", className: cn("ar-r-page-header", className), ...props, children: [
    breadcrumbs ? /* @__PURE__ */ jsx("div", { className: "ar-r-page-header__breadcrumbs", children: breadcrumbs }) : null,
    /* @__PURE__ */ jsxs("div", { className: "ar-r-page-header__row", children: [
      /* @__PURE__ */ jsxs("div", { className: "ar-r-page-header__heading", children: [
        /* @__PURE__ */ jsxs("div", { className: "ar-r-page-header__title-row", children: [
          /* @__PURE__ */ jsx("h1", { className: "ar-r-page-header__title", children: title }),
          badge ? /* @__PURE__ */ jsx("div", { className: "ar-r-page-header__badge", children: badge }) : null
        ] }),
        description ? /* @__PURE__ */ jsx("p", { className: "ar-r-page-header__description", children: description }) : null
      ] }),
      actions ? /* @__PURE__ */ jsx("div", { className: "ar-r-page-header__actions", children: actions }) : null
    ] })
  ] });
}

export { PageHeader };
