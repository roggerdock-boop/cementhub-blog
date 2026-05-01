import { j as jsxRuntimeExports, a as cn } from "./index-CfJShtyR.js";
import { C as CATEGORY_LABELS, k as CATEGORY_COLORS } from "./useArticles-BhCzzr-V.js";
function CategoryBadge({
  category,
  className,
  size = "sm"
}) {
  const label = CATEGORY_LABELS[category] ?? category;
  const colorClass = CATEGORY_COLORS[category] ?? "bg-muted text-muted-foreground";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center font-semibold rounded-sm tracking-wide uppercase",
        size === "sm" ? "text-[10px] px-2 py-0.5" : "text-xs px-3 py-1",
        colorClass,
        className
      ),
      "data-ocid": "category.badge",
      children: label
    }
  );
}
function CategoryChip({ category, active, onClick }) {
  const label = CATEGORY_LABELS[category] ?? category;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": "category.toggle",
      className: cn(
        "px-4 py-2 rounded-sm text-sm font-medium border transition-smooth cursor-pointer",
        active ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
      ),
      children: label
    }
  );
}
export {
  CategoryChip as C,
  CategoryBadge as a
};
