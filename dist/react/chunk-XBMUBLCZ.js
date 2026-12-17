'use client';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  EllipsisIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/pagination.tsx
import {
  Pagination as UiPagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious
} from "@ui-sdk/react/pagination";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
function Pagination({
  page,
  pageCount,
  onPageChange,
  totalItems,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  "aria-label": ariaLabel = "Pagination",
  className
}) {
  const safeCount = Math.max(1, pageCount);
  const safePage = Math.min(Math.max(1, page), safeCount);
  const rangeStart = totalItems !== void 0 && pageSize !== void 0 && totalItems > 0 ? (safePage - 1) * pageSize + 1 : null;
  const rangeEnd = totalItems !== void 0 && pageSize !== void 0 && totalItems > 0 ? Math.min(safePage * pageSize, totalItems) : null;
  return /* @__PURE__ */ jsxs("div", { "data-slot": "pagination-bar", className: cn("ar-r-pagination-bar", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "ar-r-pagination-bar__meta", children: [
      rangeStart !== null && rangeEnd !== null && totalItems !== void 0 ? /* @__PURE__ */ jsxs("span", { className: "ar-r-pagination-bar__range", children: [
        "Showing ",
        /* @__PURE__ */ jsx("strong", { children: rangeStart.toLocaleString() }),
        "\u2013",
        /* @__PURE__ */ jsx("strong", { children: rangeEnd.toLocaleString() }),
        " of",
        " ",
        /* @__PURE__ */ jsx("strong", { children: totalItems.toLocaleString() })
      ] }) : null,
      onPageSizeChange && pageSize !== void 0 && pageSizeOptions && pageSizeOptions.length > 0 ? /* @__PURE__ */ jsxs("label", { className: "ar-r-pagination-bar__size", children: [
        /* @__PURE__ */ jsx("span", { children: "Rows" }),
        /* @__PURE__ */ jsx(
          "select",
          {
            "aria-label": "Rows per page",
            value: pageSize,
            onChange: (event) => onPageSizeChange(Number(event.target.value)),
            className: "ar-r-pagination-bar__select",
            children: pageSizeOptions.map((opt) => /* @__PURE__ */ jsx("option", { value: opt, children: opt }, opt))
          }
        )
      ] }) : null
    ] }),
    /* @__PURE__ */ jsx(
      UiPagination,
      {
        "aria-label": ariaLabel,
        page: safePage,
        pageCount: safeCount,
        onPageChange: (next) => onPageChange(next),
        className: "ar-r-pagination",
        children: /* @__PURE__ */ jsx(PaginationList, { className: "ar-r-pagination__list", children: ({ items }) => /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(PaginationItem, { children: /* @__PURE__ */ jsxs(PaginationPrevious, { className: "ar-r-pagination__btn", "aria-label": "Previous page", children: [
            /* @__PURE__ */ jsx(ChevronLeftIcon, { width: 15, height: 15 }),
            /* @__PURE__ */ jsx("span", { className: "ar-r-pagination__step-text", children: "Previous" })
          ] }) }),
          items.map((item) => /* @__PURE__ */ jsx(PaginationItem, { children: typeof item === "number" ? /* @__PURE__ */ jsx(PaginationLink, { page: item, className: "ar-r-pagination__page" }) : /* @__PURE__ */ jsx(PaginationEllipsis, { className: "ar-r-pagination__ellipsis", children: /* @__PURE__ */ jsx(EllipsisIcon, { width: 14, height: 14 }) }) }, item)),
          /* @__PURE__ */ jsx(PaginationItem, { children: /* @__PURE__ */ jsxs(PaginationNext, { className: "ar-r-pagination__btn", "aria-label": "Next page", children: [
            /* @__PURE__ */ jsx("span", { className: "ar-r-pagination__step-text", children: "Next" }),
            /* @__PURE__ */ jsx(ChevronRightIcon, { width: 15, height: 15 })
          ] }) })
        ] }) })
      }
    )
  ] });
}

export {
  Pagination
};
