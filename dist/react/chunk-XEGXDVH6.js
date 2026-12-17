'use client';
import {
  SearchIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/kbd.tsx
import { jsx } from "react/jsx-runtime";
function Kbd({ className, ...props }) {
  return /* @__PURE__ */ jsx("kbd", { "data-slot": "kbd", className: cn("ar-r-kbd", className), ...props });
}

// react/components/command-trigger.tsx
import { Fragment, jsx as jsx2, jsxs } from "react/jsx-runtime";
function CommandTrigger({
  label = "Search\u2026",
  keys,
  className,
  type = "button",
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    "button",
    {
      type,
      "data-slot": "command-trigger",
      className: cn("ar-r-command-trigger", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx2(SearchIcon, { width: 14, height: 14, "aria-hidden": "true" }),
        /* @__PURE__ */ jsx2("span", { className: "ar-r-command-trigger__label", children: label }),
        /* @__PURE__ */ jsx2("span", { className: "ar-r-command-trigger__keys", children: keys ?? /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx2(Kbd, { children: "\u2318" }),
          /* @__PURE__ */ jsx2(Kbd, { children: "K" })
        ] }) })
      ]
    }
  );
}

export {
  CommandTrigger
};
