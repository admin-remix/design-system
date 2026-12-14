'use client';
import {
  SearchIcon,
  XIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/toolbar.tsx
import {
  Toolbar as UiToolbar,
  ToolbarButton as UiToolbarButton,
  ToolbarGroup as UiToolbarGroup,
  ToolbarSeparator as UiToolbarSeparator
} from "@ui-sdk/react/toolbar";
import { jsx, jsxs } from "react/jsx-runtime";
function Toolbar({ sticky = false, className, ...props }) {
  return /* @__PURE__ */ jsx(
    UiToolbar,
    {
      "data-slot": "toolbar",
      className: cn("ar-r-toolbar", sticky && "ar-r-toolbar--sticky", className),
      ...props
    }
  );
}
function ToolbarGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiToolbarGroup, { "data-slot": "toolbar-group", className: cn("ar-r-toolbar__group", className), ...props });
}
function ToolbarSeparator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiToolbarSeparator,
    {
      "data-slot": "toolbar-separator",
      className: cn("ar-r-toolbar__sep", className),
      ...props
    }
  );
}
function ToolbarButton({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiToolbarButton,
    {
      "data-slot": "toolbar-button",
      className: cn("ar-r-btn ar-r-btn--ghost ar-r-btn--sm", className),
      ...props
    }
  );
}
function FilterBar({
  search,
  onSearchChange,
  searchPlaceholder = "Search\u2026",
  searchLabel = "Search",
  filters,
  activeFilters,
  onClearFilters,
  actions,
  summary,
  sticky = false,
  className,
  ...props
}) {
  const hasActiveFilters = Boolean(activeFilters && activeFilters.length > 0);
  return /* @__PURE__ */ jsxs(
    "div",
    {
      "data-slot": "filter-bar",
      className: cn("ar-r-filter-bar", sticky && "ar-r-filter-bar--sticky", className),
      ...props,
      children: [
        /* @__PURE__ */ jsxs("div", { className: "ar-r-filter-bar__row", children: [
          /* @__PURE__ */ jsxs("div", { className: "ar-r-filter-bar__left", children: [
            onSearchChange !== void 0 ? /* @__PURE__ */ jsxs("div", { className: "ar-r-search-box", children: [
              /* @__PURE__ */ jsx(SearchIcon, { className: "ar-r-search-box__icon", width: 15, height: 15 }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "search",
                  value: search ?? "",
                  onChange: (event) => onSearchChange(event.target.value),
                  placeholder: searchPlaceholder,
                  "aria-label": searchLabel,
                  className: "ar-r-search-box__input"
                }
              ),
              search ? /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Clear search",
                  className: "ar-r-search-box__clear",
                  onClick: () => onSearchChange(""),
                  children: /* @__PURE__ */ jsx(XIcon, { width: 14, height: 14 })
                }
              ) : null
            ] }) : null,
            filters ? /* @__PURE__ */ jsx("div", { className: "ar-r-filter-bar__filters", children: filters }) : null
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "ar-r-filter-bar__right", children: [
            summary ? /* @__PURE__ */ jsx("div", { className: "ar-r-filter-bar__summary", children: summary }) : null,
            actions ? /* @__PURE__ */ jsx("div", { className: "ar-r-filter-bar__actions", children: actions }) : null
          ] })
        ] }),
        hasActiveFilters ? /* @__PURE__ */ jsxs("div", { className: "ar-r-filter-bar__chips", role: "list", "aria-label": "Active filters", children: [
          activeFilters?.map((chip) => /* @__PURE__ */ jsxs("span", { role: "listitem", className: "ar-r-filter-chip", children: [
            /* @__PURE__ */ jsx("span", { className: "ar-r-filter-chip__label", children: chip.label }),
            chip.value ? /* @__PURE__ */ jsx("span", { className: "ar-r-filter-chip__value", children: chip.value }) : null,
            /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                className: "ar-r-filter-chip__remove",
                "aria-label": `Remove filter ${chip.label}`,
                onClick: chip.onRemove,
                children: /* @__PURE__ */ jsx(XIcon, { width: 12, height: 12 })
              }
            )
          ] }, chip.id)),
          onClearFilters ? /* @__PURE__ */ jsx("button", { type: "button", className: "ar-r-filter-bar__clear-all", onClick: onClearFilters, children: "Clear all" }) : null
        ] }) : null
      ]
    }
  );
}

export {
  Toolbar,
  ToolbarGroup,
  ToolbarSeparator,
  ToolbarButton,
  FilterBar
};
