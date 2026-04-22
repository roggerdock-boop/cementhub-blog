import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, a as cn } from "./index-CsT2doPc.js";
import { g as estimateReadTime, h as formatDate } from "./useArticles-jquegvju.js";
import { a as CategoryBadge } from "./CategoryBadge-Vrni7yfv.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
function ArticleCard({
  article,
  className,
  variant = "default",
  index
}) {
  const readTime = estimateReadTime(article.content);
  const ocid = index !== void 0 ? `article.item.${index + 1}` : "article.card";
  if (variant === "compact") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/articles/$slug",
        params: { slug: article.slug },
        "data-ocid": ocid,
        className: cn(
          "group flex gap-4 p-4 rounded-sm border border-border bg-card hover:border-primary/30 transition-smooth",
          className
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: article.category, className: "mb-1.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold font-display text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug mt-1", children: article.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-2 text-muted-foreground text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              readTime,
              " min read"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(article.publishDate) })
          ] })
        ] })
      }
    );
  }
  if (variant === "featured") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/articles/$slug",
        params: { slug: article.slug },
        "data-ocid": ocid,
        className: cn(
          "group block rounded-sm border border-border bg-card overflow-hidden hover:shadow-md hover:border-primary/30 transition-smooth",
          className
        ),
        children: [
          article.featuredImageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[16/7] overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: article.featuredImageUrl,
              alt: article.title,
              className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: article.category, size: "md" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-3 text-2xl font-bold font-display text-foreground group-hover:text-primary transition-colors leading-tight line-clamp-3", children: article.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground text-sm leading-relaxed line-clamp-3", children: article.excerpt }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mt-4 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5" }),
                article.authorName
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(article.publishDate) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
                readTime,
                " min read"
              ] })
            ] })
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to: "/articles/$slug",
      params: { slug: article.slug },
      "data-ocid": ocid,
      className: cn(
        "group block rounded-sm border border-border bg-card overflow-hidden hover:shadow-md hover:border-primary/30 transition-smooth",
        className
      ),
      children: [
        article.featuredImageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: article.featuredImageUrl,
            alt: article.title,
            className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: article.category }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-2 text-base font-semibold font-display text-foreground group-hover:text-primary transition-colors leading-snug line-clamp-2", children: article.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1.5 text-muted-foreground text-sm leading-relaxed line-clamp-2", children: article.excerpt }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-3 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3 h-3" }),
              article.authorName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(article.publishDate) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              readTime,
              " min"
            ] })
          ] })
        ] })
      ]
    }
  );
}
export {
  ArticleCard as A,
  Clock as C,
  User as U
};
