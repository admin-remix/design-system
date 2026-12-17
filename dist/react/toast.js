'use client';
"use client";
import {
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  InfoIcon,
  LoaderIcon,
  XIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/toast.tsx
import { createContext, useContext, useEffect, useState } from "react";
import {
  Toast as UiToast,
  ToastAction as UiToastAction,
  ToastClose as UiToastClose,
  ToastDescription as UiToastDescription,
  ToastRegion as UiToastRegion,
  ToastTitle as UiToastTitle,
  createToaster,
  toast as globalToast
} from "@ui-sdk/react/toast";
import { jsx, jsxs } from "react/jsx-runtime";
var ToasterContext = createContext(globalToast);
function ToastProvider({
  children,
  position = "bottom-right",
  toaster: explicitToaster,
  isolated = false,
  className
}) {
  const [localToaster] = useState(() => isolated ? createToaster() : null);
  const activeToaster = explicitToaster ?? localToaster ?? globalToast;
  useEffect(() => {
    if (!localToaster) return;
    return () => {
      localToaster.dismiss();
    };
  }, [localToaster]);
  return /* @__PURE__ */ jsxs(ToasterContext.Provider, { value: activeToaster, children: [
    children,
    /* @__PURE__ */ jsx(ToastViewport, { toaster: activeToaster, position, className })
  ] });
}
function ToastViewport({
  toaster,
  position = "bottom-right",
  className
}) {
  const ctxToaster = useContext(ToasterContext);
  const resolved = toaster ?? ctxToaster;
  return /* @__PURE__ */ jsx(
    UiToastRegion,
    {
      toaster: resolved,
      "data-slot": "toast-region",
      "data-position": position,
      className: cn("ar-r-toast-region", className),
      children: () => /* @__PURE__ */ jsxs(UiToast, { "data-slot": "toast", className: "ar-r-toast", children: [
        /* @__PURE__ */ jsxs("span", { className: "ar-r-toast__icon", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx(CheckCircleIcon, { "data-show": "success", width: 16, height: 16 }),
          /* @__PURE__ */ jsx(InfoIcon, { "data-show": "info", width: 16, height: 16 }),
          /* @__PURE__ */ jsx(AlertTriangleIcon, { "data-show": "warning", width: 16, height: 16 }),
          /* @__PURE__ */ jsx(AlertCircleIcon, { "data-show": "error", width: 16, height: 16 }),
          /* @__PURE__ */ jsx(LoaderIcon, { "data-show": "loading", className: "ar-r-spin", width: 16, height: 16 })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "ar-r-toast__body", children: [
          /* @__PURE__ */ jsx(UiToastTitle, { className: "ar-r-toast__title" }),
          /* @__PURE__ */ jsx(UiToastDescription, { className: "ar-r-toast__description" })
        ] }),
        /* @__PURE__ */ jsx(UiToastAction, { className: "ar-r-toast__action" }),
        /* @__PURE__ */ jsx(UiToastClose, { "aria-label": "Dismiss notification", className: "ar-r-toast__close", children: /* @__PURE__ */ jsx(XIcon, { width: 14, height: 14 }) })
      ] })
    }
  );
}
function useToast() {
  return useContext(ToasterContext);
}
export {
  UiToast as Toast,
  UiToastAction as ToastAction,
  UiToastClose as ToastClose,
  UiToastDescription as ToastDescription,
  ToastProvider,
  UiToastRegion as ToastRegion,
  UiToastTitle as ToastTitle,
  ToastViewport,
  createToaster,
  globalToast as toast,
  useToast
};
