'use client';
"use client";
import {
  CommandTrigger
} from "./chunk-XEGXDVH6.js";
import {
  Sheet,
  SheetBackdrop,
  SheetContent,
  SheetTitle
} from "./chunk-3DBCNR6J.js";
import {
  MenuIcon,
  PanelLeftIcon,
  XIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/app-shell.tsx
import { createContext, useContext, useEffect, useState } from "react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var AppShellContext = createContext(false);
function AppShell({
  brand,
  brandCompact,
  navigation,
  renderNavLink,
  headerLeft,
  headerRight,
  sidebarFooter,
  onOpenCommandPalette,
  commandPaletteLabel = "Search\u2026",
  defaultCollapsed = false,
  collapsible = true,
  children,
  className
}) {
  const alreadyInsideShell = useContext(AppShellContext);
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    if (alreadyInsideShell && process.env.NODE_ENV !== "production") {
      console.warn(
        "[Harbor AppShell] Nested AppShell detected. Applications must render a single navigation shell (never two menus)."
      );
    }
  }, [alreadyInsideShell]);
  function renderNavList(isCollapsed, onNavigate) {
    return /* @__PURE__ */ jsx("nav", { "aria-label": "Primary navigation", className: "ar-r-shell__nav", children: navigation.map((section) => /* @__PURE__ */ jsxs("div", { className: "ar-r-shell__nav-section", children: [
      section.label && !isCollapsed ? /* @__PURE__ */ jsx("div", { className: "ar-r-shell__nav-heading", children: section.label }) : null,
      /* @__PURE__ */ jsx("ul", { className: "ar-r-shell__nav-list", children: section.items.map((item) => {
        const linkClass = cn(
          "ar-r-shell__nav-link",
          item.active && "ar-r-shell__nav-link--active",
          isCollapsed && "ar-r-shell__nav-link--collapsed"
        );
        const inner = /* @__PURE__ */ jsxs(Fragment, { children: [
          item.icon ? /* @__PURE__ */ jsx("span", { className: "ar-r-shell__nav-icon", "aria-hidden": "true", children: item.icon }) : null,
          !isCollapsed ? /* @__PURE__ */ jsx("span", { className: "ar-r-shell__nav-label", children: item.label }) : null,
          !isCollapsed && item.badge !== void 0 ? /* @__PURE__ */ jsx("span", { className: "ar-r-shell__nav-badge", children: item.badge }) : null
        ] });
        return /* @__PURE__ */ jsx("li", { children: renderNavLink ? renderNavLink(item, linkClass, inner) : /* @__PURE__ */ jsx(
          "a",
          {
            href: item.href,
            "aria-current": item.active ? "page" : void 0,
            title: isCollapsed ? item.label : void 0,
            className: linkClass,
            onClick: () => {
              item.onClick?.();
              onNavigate?.();
            },
            children: inner
          }
        ) }, item.id);
      }) })
    ] }, section.id)) });
  }
  return /* @__PURE__ */ jsx(AppShellContext.Provider, { value: true, children: /* @__PURE__ */ jsxs(
    "div",
    {
      "data-slot": "app-shell",
      "data-surface": "app",
      "data-collapsed": collapsed ? "" : void 0,
      className: cn("ar-app ar-r-shell", collapsed && "ar-r-shell--collapsed", className),
      children: [
        /* @__PURE__ */ jsxs("aside", { className: "ar-r-shell__sidebar", "aria-label": "Application sidebar", children: [
          /* @__PURE__ */ jsxs("div", { className: "ar-r-shell__brand", children: [
            /* @__PURE__ */ jsx("div", { className: "ar-r-shell__brand-content", children: collapsed && brandCompact ? brandCompact : brand }),
            collapsible ? /* @__PURE__ */ jsx(
              "button",
              {
                type: "button",
                "aria-label": collapsed ? "Expand sidebar" : "Collapse sidebar",
                "aria-expanded": !collapsed,
                onClick: () => setCollapsed((prev) => !prev),
                className: "ar-r-shell__collapse-btn",
                children: /* @__PURE__ */ jsx(PanelLeftIcon, { width: 16, height: 16 })
              }
            ) : null
          ] }),
          renderNavList(collapsed),
          sidebarFooter ? /* @__PURE__ */ jsx("div", { className: "ar-r-shell__sidebar-footer", children: sidebarFooter }) : null
        ] }),
        /* @__PURE__ */ jsxs(Sheet, { open: mobileOpen, onOpenChange: setMobileOpen, side: "left", children: [
          /* @__PURE__ */ jsx(SheetBackdrop, {}),
          /* @__PURE__ */ jsxs(SheetContent, { size: "sm", showCloseButton: false, className: "ar-r-shell__mobile-drawer", children: [
            /* @__PURE__ */ jsxs("div", { className: "ar-r-shell__brand", children: [
              /* @__PURE__ */ jsx(SheetTitle, { className: "ar-r-shell__brand-content", children: brand }),
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Close navigation",
                  onClick: () => setMobileOpen(false),
                  className: "ar-r-shell__collapse-btn",
                  children: /* @__PURE__ */ jsx(XIcon, { width: 16, height: 16 })
                }
              )
            ] }),
            renderNavList(false, () => setMobileOpen(false)),
            sidebarFooter ? /* @__PURE__ */ jsx("div", { className: "ar-r-shell__sidebar-footer", children: sidebarFooter }) : null
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "ar-r-shell__main-wrap", children: [
          /* @__PURE__ */ jsxs("header", { className: "ar-r-shell__topbar", children: [
            /* @__PURE__ */ jsxs("div", { className: "ar-r-shell__topbar-left", children: [
              /* @__PURE__ */ jsx(
                "button",
                {
                  type: "button",
                  "aria-label": "Open navigation",
                  onClick: () => setMobileOpen(true),
                  className: "ar-r-shell__mobile-trigger",
                  children: /* @__PURE__ */ jsx(MenuIcon, { width: 18, height: 18 })
                }
              ),
              headerLeft,
              onOpenCommandPalette ? /* @__PURE__ */ jsx(
                CommandTrigger,
                {
                  label: commandPaletteLabel,
                  onClick: onOpenCommandPalette,
                  "aria-label": "Open command palette"
                }
              ) : null
            ] }),
            headerRight ? /* @__PURE__ */ jsx("div", { className: "ar-r-shell__topbar-right", children: headerRight }) : null
          ] }),
          /* @__PURE__ */ jsx("main", { className: "ar-r-shell__content", children })
        ] })
      ]
    }
  ) });
}
export {
  AppShell
};
