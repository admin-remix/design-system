'use client';

// react/lib/icons.tsx
import { jsx, jsxs } from "react/jsx-runtime";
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
function CheckIcon(props) {
  return /* @__PURE__ */ jsx(Icon, { ...props, children: /* @__PURE__ */ jsx("path", { d: "M20 6 9 17l-5-5" }) });
}
function MinusIcon(props) {
  return /* @__PURE__ */ jsx(Icon, { ...props, children: /* @__PURE__ */ jsx("path", { d: "M5 12h14" }) });
}
function XIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("path", { d: "M18 6 6 18" }),
    /* @__PURE__ */ jsx("path", { d: "m6 6 12 12" })
  ] });
}
function ChevronDownIcon(props) {
  return /* @__PURE__ */ jsx(Icon, { ...props, children: /* @__PURE__ */ jsx("path", { d: "m6 9 6 6 6-6" }) });
}
function ChevronUpIcon(props) {
  return /* @__PURE__ */ jsx(Icon, { ...props, children: /* @__PURE__ */ jsx("path", { d: "m18 15-6-6-6 6" }) });
}
function ChevronRightIcon(props) {
  return /* @__PURE__ */ jsx(Icon, { ...props, children: /* @__PURE__ */ jsx("path", { d: "m9 18 6-6-6-6" }) });
}
function ChevronLeftIcon(props) {
  return /* @__PURE__ */ jsx(Icon, { ...props, children: /* @__PURE__ */ jsx("path", { d: "m15 18-6-6 6-6" }) });
}
function ChevronsUpDownIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("path", { d: "m7 15 5 5 5-5" }),
    /* @__PURE__ */ jsx("path", { d: "m7 9 5-5 5 5" })
  ] });
}
function SearchIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("circle", { cx: "11", cy: "11", r: "8" }),
    /* @__PURE__ */ jsx("path", { d: "m21 21-4.3-4.3" })
  ] });
}
function CalendarIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("path", { d: "M8 2v4" }),
    /* @__PURE__ */ jsx("path", { d: "M16 2v4" }),
    /* @__PURE__ */ jsx("rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M3 10h18" })
  ] });
}
function LoaderIcon(props) {
  return /* @__PURE__ */ jsx(Icon, { ...props, children: /* @__PURE__ */ jsx("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) });
}
function MenuIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("line", { x1: "4", x2: "20", y1: "12", y2: "12" }),
    /* @__PURE__ */ jsx("line", { x1: "4", x2: "20", y1: "6", y2: "6" }),
    /* @__PURE__ */ jsx("line", { x1: "4", x2: "20", y1: "18", y2: "18" })
  ] });
}
function ColumnsIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M9 3v18" }),
    /* @__PURE__ */ jsx("path", { d: "M15 3v18" })
  ] });
}
function EllipsisIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "1" }),
    /* @__PURE__ */ jsx("circle", { cx: "19", cy: "12", r: "1" }),
    /* @__PURE__ */ jsx("circle", { cx: "5", cy: "12", r: "1" })
  ] });
}
function AlertCircleIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ jsx("line", { x1: "12", x2: "12", y1: "8", y2: "12" }),
    /* @__PURE__ */ jsx("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })
  ] });
}
function CheckCircleIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("path", { d: "M22 11.08V12a10 10 0 1 1-5.93-9.14" }),
    /* @__PURE__ */ jsx("path", { d: "m9 11 3 3L22 4" })
  ] });
}
function AlertTriangleIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }),
    /* @__PURE__ */ jsx("path", { d: "M12 9v4" }),
    /* @__PURE__ */ jsx("path", { d: "M12 17h.01" })
  ] });
}
function InfoIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("circle", { cx: "12", cy: "12", r: "10" }),
    /* @__PURE__ */ jsx("path", { d: "M12 16v-4" }),
    /* @__PURE__ */ jsx("path", { d: "M12 8h.01" })
  ] });
}
function InboxIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }),
    /* @__PURE__ */ jsx("path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" })
  ] });
}
function PanelLeftIcon(props) {
  return /* @__PURE__ */ jsxs(Icon, { ...props, children: [
    /* @__PURE__ */ jsx("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }),
    /* @__PURE__ */ jsx("path", { d: "M9 3v18" })
  ] });
}

export {
  CheckIcon,
  MinusIcon,
  XIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ChevronRightIcon,
  ChevronLeftIcon,
  ChevronsUpDownIcon,
  SearchIcon,
  CalendarIcon,
  LoaderIcon,
  MenuIcon,
  ColumnsIcon,
  EllipsisIcon,
  AlertCircleIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  InfoIcon,
  InboxIcon,
  PanelLeftIcon
};
