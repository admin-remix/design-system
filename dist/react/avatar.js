'use client';
"use client";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/avatar.tsx
import {
  Avatar as UiAvatar,
  AvatarFallback as UiAvatarFallback,
  AvatarImage as UiAvatarImage
} from "@ui-sdk/react/avatar";
import { jsx, jsxs } from "react/jsx-runtime";
function Avatar({ size = "md", className, ...props }) {
  return /* @__PURE__ */ jsx(
    UiAvatar,
    {
      "data-slot": "avatar",
      "data-size": size,
      className: cn("ar-r-avatar", `ar-r-avatar--${size}`, className),
      ...props
    }
  );
}
function AvatarImage({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiAvatarImage, { "data-slot": "avatar-image", className: cn("ar-r-avatar__image", className), ...props });
}
function AvatarFallback({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiAvatarFallback, { "data-slot": "avatar-fallback", className: cn("ar-r-avatar__fallback", className), ...props });
}
function initialsOf(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ""}${parts[parts.length - 1][0] ?? ""}`.toUpperCase();
}
function UserAvatar({ name, src, size = "md", className }) {
  return /* @__PURE__ */ jsxs(Avatar, { size, className, children: [
    src ? /* @__PURE__ */ jsx(AvatarImage, { src, alt: name }) : null,
    /* @__PURE__ */ jsxs(AvatarFallback, { children: [
      /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: initialsOf(name) }),
      /* @__PURE__ */ jsx("span", { className: "ar-r-sr-only", children: name })
    ] })
  ] });
}
export {
  Avatar,
  AvatarFallback,
  AvatarImage,
  UserAvatar
};
