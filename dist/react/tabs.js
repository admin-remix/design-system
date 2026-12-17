'use client';
"use client";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/tabs.tsx
import {
  Tabs as UiTabs,
  TabsList as UiTabsList,
  TabsPanel as UiTabsPanel,
  TabsTab as UiTabsTab
} from "@ui-sdk/react/tabs";
import { jsx } from "react/jsx-runtime";
function Tabs({ className, ...props }) {
  return /* @__PURE__ */ jsx(UiTabs, { "data-slot": "tabs", className: cn("ar-r-tabs", className), ...props });
}
function TabsList({ variant = "underline", className, ...props }) {
  return /* @__PURE__ */ jsx(
    UiTabsList,
    {
      "data-slot": "tabs-list",
      "data-variant": variant,
      className: cn("ar-r-tabs__list", `ar-r-tabs__list--${variant}`, className),
      ...props
    }
  );
}
function TabsTab({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiTabsTab, { "data-slot": "tabs-tab", className: cn("ar-r-tabs__tab", className), ...props });
}
function TabsPanel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiTabsPanel, { "data-slot": "tabs-panel", className: cn("ar-r-tabs__panel", className), ...props });
}
export {
  Tabs,
  TabsPanel as TabsContent,
  TabsList,
  TabsPanel,
  TabsTab,
  TabsTab as TabsTrigger
};
