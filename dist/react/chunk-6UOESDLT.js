'use client';
import {
  LoaderIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/button.tsx
import { Button as UiButton } from "@ui-sdk/react/button";
import { jsx, jsxs } from "react/jsx-runtime";
function resolveVariant(variant) {
  return variant === "default" ? "primary" : variant;
}
function buttonVariants(options) {
  const variant = resolveVariant(options?.variant ?? "primary");
  const size = options?.size ?? "md";
  return cn(
    "ar-r-btn",
    `ar-r-btn--${variant}`,
    `ar-r-btn--${size}`,
    options?.iconOnly && "ar-r-btn--icon",
    options?.className
  );
}
function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className,
  children,
  ...props
}) {
  const resolved = resolveVariant(variant);
  return /* @__PURE__ */ jsxs(
    UiButton,
    {
      "data-slot": "button",
      "data-variant": resolved,
      "data-size": size,
      "data-loading": loading ? "" : void 0,
      disabled: disabled || loading,
      "aria-busy": loading || void 0,
      className: buttonVariants({ variant: resolved, size, className }),
      ...props,
      children: [
        loading ? /* @__PURE__ */ jsx(LoaderIcon, { className: "ar-r-spin", width: 15, height: 15 }) : null,
        children
      ]
    }
  );
}
function IconButton({
  variant = "ghost",
  size = "md",
  loading = false,
  disabled,
  icon,
  children,
  className,
  ...props
}) {
  const resolved = resolveVariant(variant);
  return /* @__PURE__ */ jsx(
    UiButton,
    {
      "data-variant": resolved,
      "data-size": size,
      "data-icon-only": "",
      "data-loading": loading ? "" : void 0,
      disabled: disabled || loading,
      "aria-busy": loading || void 0,
      className: buttonVariants({ variant: resolved, size, iconOnly: true, className }),
      ...props,
      children: loading ? /* @__PURE__ */ jsx(LoaderIcon, { className: "ar-r-spin", width: 15, height: 15 }) : icon ?? children
    }
  );
}

export {
  buttonVariants,
  Button,
  IconButton
};
