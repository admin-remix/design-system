'use client';
import {
  CheckIcon,
  ChevronRightIcon
} from "./chunk-4KKWBFWX.js";
import {
  cn
} from "./chunk-VEA7N46C.js";

// react/components/dropdown-menu.tsx
import {
  Menu as UiMenu,
  MenuCheckboxItem as UiMenuCheckboxItem,
  MenuContent as UiMenuContent,
  MenuGroup as UiMenuGroup,
  MenuGroupLabel as UiMenuGroupLabel,
  MenuItem as UiMenuItem,
  MenuItemIndicator as UiMenuItemIndicator,
  MenuRadioGroup as UiMenuRadioGroup,
  MenuRadioItem as UiMenuRadioItem,
  MenuSeparator as UiMenuSeparator,
  MenuShortcut as UiMenuShortcut,
  MenuSub as UiMenuSub,
  MenuSubContent as UiMenuSubContent,
  MenuSubTrigger as UiMenuSubTrigger,
  MenuTrigger as UiMenuTrigger
} from "@ui-sdk/react/menu";
import { jsx, jsxs } from "react/jsx-runtime";
function DropdownMenu(props) {
  return /* @__PURE__ */ jsx(UiMenu, { ...props });
}
function DropdownMenuTrigger(props) {
  return /* @__PURE__ */ jsx(UiMenuTrigger, { "data-slot": "dropdown-menu-trigger", ...props });
}
function DropdownMenuContent({
  className,
  sideOffset = 6,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiMenuContent,
    {
      "data-slot": "dropdown-menu-content",
      sideOffset,
      className: cn("ar-r-popover-panel ar-r-menu-content", className),
      ...props
    }
  );
}
function DropdownMenuItem({
  className,
  destructive,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiMenuItem,
    {
      "data-slot": "dropdown-menu-item",
      destructive,
      className: cn("ar-r-list-item", destructive && "ar-r-list-item--destructive", className),
      ...props
    }
  );
}
function DropdownMenuCheckboxItem({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    UiMenuCheckboxItem,
    {
      "data-slot": "dropdown-menu-checkbox-item",
      className: cn("ar-r-list-item ar-r-list-item--checkable", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx("span", { className: "ar-r-list-item__check-slot", children: /* @__PURE__ */ jsx(UiMenuItemIndicator, { className: "ar-r-list-item__check", children: /* @__PURE__ */ jsx(CheckIcon, { width: 14, height: 14 }) }) }),
        /* @__PURE__ */ jsx("span", { className: "ar-r-list-item__label", children })
      ]
    }
  );
}
function DropdownMenuRadioGroup(props) {
  return /* @__PURE__ */ jsx(UiMenuRadioGroup, { "data-slot": "dropdown-menu-radio-group", ...props });
}
function DropdownMenuRadioItem({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    UiMenuRadioItem,
    {
      "data-slot": "dropdown-menu-radio-item",
      className: cn("ar-r-list-item ar-r-list-item--checkable", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx("span", { className: "ar-r-list-item__check-slot", children: /* @__PURE__ */ jsx(UiMenuItemIndicator, { className: "ar-r-list-item__radio-dot" }) }),
        /* @__PURE__ */ jsx("span", { className: "ar-r-list-item__label", children })
      ]
    }
  );
}
function DropdownMenuGroup({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiMenuGroup, { "data-slot": "dropdown-menu-group", className: cn("ar-r-list-group", className), ...props });
}
function DropdownMenuLabel({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiMenuGroupLabel,
    {
      "data-slot": "dropdown-menu-label",
      className: cn("ar-r-list-group-label", className),
      ...props
    }
  );
}
function DropdownMenuSeparator({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiMenuSeparator,
    {
      "data-slot": "dropdown-menu-separator",
      className: cn("ar-r-list-separator", className),
      ...props
    }
  );
}
function DropdownMenuShortcut({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(UiMenuShortcut, { "data-slot": "dropdown-menu-shortcut", className: cn("ar-r-menu-shortcut", className), ...props });
}
function DropdownMenuSub(props) {
  return /* @__PURE__ */ jsx(UiMenuSub, { ...props });
}
function DropdownMenuSubTrigger({
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxs(
    UiMenuSubTrigger,
    {
      "data-slot": "dropdown-menu-sub-trigger",
      className: cn("ar-r-list-item", className),
      ...props,
      children: [
        /* @__PURE__ */ jsx("span", { className: "ar-r-list-item__label", children }),
        /* @__PURE__ */ jsx(ChevronRightIcon, { width: 14, height: 14 })
      ]
    }
  );
}
function DropdownMenuSubContent({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsx(
    UiMenuSubContent,
    {
      "data-slot": "dropdown-menu-sub-content",
      className: cn("ar-r-popover-panel ar-r-menu-content", className),
      ...props
    }
  );
}

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent
};
