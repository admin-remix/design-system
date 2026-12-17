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
function ChevronRightIcon(props) {
  return /* @__PURE__ */ jsx(Icon, { ...props, children: /* @__PURE__ */ jsx("path", { d: "m9 18 6-6-6-6" }) });
}
function Breadcrumbs({
  items,
  separator,
  renderLink,
  className,
  ...props
}) {
  if (items.length === 0) return null;
  return /* @__PURE__ */ jsx(
    "nav",
    {
      "data-slot": "breadcrumbs",
      "aria-label": "Breadcrumb",
      className: cn("ar-r-breadcrumbs", className),
      ...props,
      children: /* @__PURE__ */ jsx("ol", { className: "ar-r-breadcrumbs__list", children: items.map((item, index) => {
        const isLast = index === items.length - 1;
        return /* @__PURE__ */ jsxs("li", { className: "ar-r-breadcrumbs__item", children: [
          index > 0 ? /* @__PURE__ */ jsx("span", { className: "ar-r-breadcrumbs__sep", "aria-hidden": "true", children: separator ?? /* @__PURE__ */ jsx(ChevronRightIcon, { width: 14, height: 14 }) }) : null,
          isLast ? /* @__PURE__ */ jsx("span", { className: "ar-r-breadcrumbs__current", "aria-current": "page", children: item.label }) : renderLink ? renderLink(item, "ar-r-breadcrumbs__link") : item.href ? /* @__PURE__ */ jsx("a", { href: item.href, onClick: item.onClick, className: "ar-r-breadcrumbs__link", children: item.label }) : /* @__PURE__ */ jsx("span", { className: "ar-r-breadcrumbs__text", children: item.label })
        ] }, `${item.label}-${index}`);
      }) })
    }
  );
}

export { Breadcrumbs };
