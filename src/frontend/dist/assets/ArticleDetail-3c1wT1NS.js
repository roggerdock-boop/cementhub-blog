import { c as createLucideIcon, d as useParams, r as reactExports, j as jsxRuntimeExports, L as Link, e as ue, S as Skeleton } from "./index-CfJShtyR.js";
import { C as Clock, A as ArticleCard } from "./ArticleCard-BrfWnYCC.js";
import { a as CategoryBadge } from "./CategoryBadge-RoE2iUIq.js";
import { B as Button } from "./button-BAbB-VqF.js";
import { e as useArticleBySlug, f as useIncrementViewCount, u as useLatestArticles, g as estimateReadTime, C as CATEGORY_LABELS, h as formatDate } from "./useArticles-BhCzzr-V.js";
import { C as ChevronRight } from "./chevron-right-BrOhgSPc.js";
import { U as User } from "./user-CkKEPjsD.js";
import { E as Eye } from "./eye-42xO9HuG.js";
import { C as ChevronDown } from "./chevron-down-ecPgUlnE.js";
import "./index-Dy4WRN1w.js";
import "./backend-DOIdhr00.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
];
const Copy = createLucideIcon("copy", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
function extractToc(html) {
  var _a;
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const headings = doc.querySelectorAll("h2, h3");
  const items = [];
  for (const h of Array.from(headings)) {
    const text = ((_a = h.textContent) == null ? void 0 : _a.trim()) ?? "";
    const level = h.tagName === "H2" ? 2 : 3;
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    items.push({ id, text, level });
  }
  return items;
}
function addAnchorIds(html) {
  const seen = {};
  return html.replace(
    /<(h[23])([^>]*)>([\s\S]*?)<\/h[23]>/gi,
    (_, tag, attrs, inner) => {
      const text = inner.replace(/<[^>]+>/g, "").trim();
      const baseId = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const count = seen[baseId] ?? 0;
      seen[baseId] = count + 1;
      const id = count === 0 ? baseId : `${baseId}-${count}`;
      return `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
    }
  );
}
function TocList({ items, activeId }) {
  if (items.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { "aria-label": "Table of contents", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3", children: "Table of Contents" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { className: "space-y-1", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href: `#${item.id}`,
        "data-ocid": "article.toc.link",
        onClick: (e) => {
          e.preventDefault();
          const el = document.getElementById(item.id);
          if (el)
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        },
        className: [
          "block text-sm leading-snug transition-colors duration-200 py-0.5",
          item.level === 3 ? "pl-4" : "",
          activeId === item.id ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"
        ].join(" "),
        children: item.text
      }
    ) }, `${item.id}-${item.level}`)) })
  ] });
}
function ArticleSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "article.loading_state",
      className: "max-w-7xl mx-auto px-4 sm:px-6 py-10 lg:py-16",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-64 mb-8" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-4/5 mb-6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-72 w-full rounded-sm mb-10" }),
          [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full mb-3" }, i))
        ] })
      ]
    }
  );
}
function ArticleNotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "article.error_state",
      className: "max-w-2xl mx-auto px-4 py-24 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-7xl font-bold font-display text-muted-foreground/20 mb-4 select-none", children: "404" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground mb-3", children: "Article Not Found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "The article you're looking for doesn't exist or may have been moved." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/articles",
            search: { q: "", category: "", sort: "date", page: 1 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "default", "data-ocid": "article.back_button", children: "Browse All Articles" })
          }
        )
      ]
    }
  );
}
function ArticleDetail() {
  const { slug } = useParams({ from: "/articles/$slug" });
  const { data: article, isLoading } = useArticleBySlug(slug);
  const incrementView = useIncrementViewCount();
  const { data: latestArticles } = useLatestArticles(9);
  const [activeHeading, setActiveHeading] = reactExports.useState("");
  const [tocOpen, setTocOpen] = reactExports.useState(false);
  const viewIncremented = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (article && !viewIncremented.current) {
      viewIncremented.current = true;
      incrementView.mutate(article.id);
    }
  }, [article, incrementView]);
  reactExports.useEffect(() => {
    if (!article) return;
    document.title = `${article.title} | The Kiln — Cement Engineering Hub`;
    const setMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr.split("=")[0], attr.split("=")[1] ?? "");
        document.head.appendChild(el);
      }
      el.content = value;
    };
    setMeta(
      'meta[name="description"]',
      "name=description",
      article.metaDescription
    );
    setMeta('meta[property="og:type"]', "property=og:type", "article");
    setMeta('meta[property="og:title"]', "property=og:title", article.title);
    setMeta(
      'meta[property="og:description"]',
      "property=og:description",
      article.metaDescription
    );
    setMeta('meta[property="og:url"]', "property=og:url", window.location.href);
    return () => {
      document.title = "The Kiln — Cement Engineering Hub";
    };
  }, [article]);
  reactExports.useEffect(() => {
    if (!article) return;
    const headings = document.querySelectorAll(
      "article h2[id], article h3[id]"
    );
    if (!headings.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHeading(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "-10% 0px -70% 0px" }
    );
    for (const h of Array.from(headings)) observer.observe(h);
    return () => observer.disconnect();
  }, [article]);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleSkeleton, {});
  if (!article) return /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleNotFound, {});
  const readTime = estimateReadTime(article.content);
  const processedContent = addAnchorIds(article.content);
  const tocItems = extractToc(article.content);
  const categoryLabel = CATEGORY_LABELS[article.category] ?? article.category;
  const relatedArticles = (latestArticles ?? []).filter((a) => a.category === article.category && a.id !== article.id).slice(0, 3);
  function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
      ue.success("Link copied to clipboard!", { duration: 4e3 });
    });
  }
  const publishedAt = new Date(Number(article.publishDate)).toISOString();
  const updatedAt = new Date(Number(article.lastUpdated)).toISOString();
  const showUpdated = article.lastUpdated !== article.publishDate && Math.abs(Number(article.lastUpdated) - Number(article.publishDate)) > 864e5;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "nav",
      {
        "aria-label": "Breadcrumb",
        className: "border-b border-border bg-card",
        "data-ocid": "article.breadcrumb",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-1.5 text-sm text-muted-foreground flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/",
              className: "hover:text-primary transition-colors",
              "data-ocid": "breadcrumb.home_link",
              children: "Home"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/articles",
              className: "hover:text-primary transition-colors",
              "data-ocid": "breadcrumb.articles_link",
              search: { q: "", category: "", sort: "date", page: 1 },
              children: "Articles"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/articles",
              search: {
                category: article.category,
                q: "",
                sort: "date",
                page: 1
              },
              className: "hover:text-primary transition-colors",
              "data-ocid": "breadcrumb.category_link",
              children: categoryLabel
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "aria-hidden": "true", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "li",
            {
              className: "text-foreground font-medium truncate max-w-[200px] sm:max-w-xs",
              "aria-current": "page",
              children: article.title
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:grid lg:grid-cols-[1fr_280px] lg:gap-12 xl:gap-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "article",
          {
            itemScope: true,
            itemType: "https://schema.org/Article",
            "data-ocid": "article.body_container",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mb-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CategoryBadge,
                  {
                    category: article.category,
                    size: "md",
                    className: "mb-4"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h1",
                  {
                    itemProp: "headline",
                    className: "text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-foreground leading-tight tracking-tight mb-5",
                    children: article.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground border-y border-border py-4",
                    "data-ocid": "article.meta",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: "flex items-center gap-1.5",
                          itemProp: "author",
                          itemScope: true,
                          itemType: "https://schema.org/Person",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 shrink-0" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "font-medium text-foreground",
                                itemProp: "name",
                                children: article.authorName
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 shrink-0" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("time", { dateTime: publishedAt, itemProp: "datePublished", children: formatDate(article.publishDate) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 shrink-0" }),
                        readTime,
                        " min read"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-4 h-4 shrink-0" }),
                        Number(article.viewCount).toLocaleString(),
                        " views"
                      ] }),
                      showUpdated && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-xs", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-3.5 h-3.5 shrink-0" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("time", { dateTime: updatedAt, itemProp: "dateModified", children: [
                          "Updated ",
                          formatDate(article.lastUpdated)
                        ] })
                      ] })
                    ]
                  }
                )
              ] }),
              article.featuredImageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("figure", { className: "mb-8 -mx-4 sm:mx-0 sm:rounded-sm overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: article.featuredImageUrl,
                  alt: article.title,
                  loading: "lazy",
                  className: "w-full max-h-[480px] object-cover",
                  itemProp: "image",
                  "data-ocid": "article.featured_image"
                }
              ) }),
              tocItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "lg:hidden mb-8 border border-border rounded-sm bg-card overflow-hidden",
                  "data-ocid": "article.mobile_toc",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setTocOpen(!tocOpen),
                        className: "w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-foreground",
                        "aria-expanded": tocOpen,
                        "aria-controls": "mobile-toc-content",
                        "data-ocid": "article.toc_toggle",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Table of Contents" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            ChevronDown,
                            {
                              className: `w-4 h-4 text-muted-foreground transition-transform duration-200 ${tocOpen ? "rotate-180" : ""}`
                            }
                          )
                        ]
                      }
                    ),
                    tocOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        id: "mobile-toc-content",
                        className: "px-4 pb-4 border-t border-border pt-3",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(TocList, { items: tocItems, activeId: activeHeading })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "section",
                {
                  "data-ocid": "article.body",
                  className: "prose prose-slate dark:prose-invert max-w-none\n                  prose-headings:font-display prose-headings:font-bold prose-headings:text-foreground\n                  prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:scroll-mt-24\n                  prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-h3:scroll-mt-24\n                  prose-p:text-foreground prose-p:leading-relaxed prose-p:mb-5\n                  prose-a:text-primary prose-a:no-underline hover:prose-a:underline\n                  prose-strong:text-foreground prose-strong:font-semibold\n                  prose-code:text-primary prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:font-mono prose-code:before:content-none prose-code:after:content-none\n                  prose-pre:bg-muted prose-pre:border prose-pre:border-border prose-pre:rounded-sm\n                  prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground prose-blockquote:italic prose-blockquote:not-italic\n                  prose-ul:text-foreground prose-ol:text-foreground prose-li:my-1\n                  prose-img:rounded-sm prose-img:border prose-img:border-border\n                  prose-table:text-sm prose-th:text-foreground prose-th:bg-muted/60 prose-td:text-foreground\n                  prose-hr:border-border",
                  dangerouslySetInnerHTML: { __html: processedContent },
                  itemProp: "articleBody"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "section",
                {
                  className: "mt-12 pt-8 border-t border-border",
                  "data-ocid": "article.share_section",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4", children: "Share this article" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "outline",
                        size: "sm",
                        onClick: copyLink,
                        className: "gap-2",
                        "data-ocid": "article.copy_link_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4" }),
                          "Copy Link"
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        relatedArticles.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "mt-16 pt-10 border-t border-border",
            "data-ocid": "article.related_section",
            "aria-label": "Related articles",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-xl font-bold font-display text-foreground", children: [
                  "More from ",
                  categoryLabel
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/articles",
                    search: {
                      category: article.category,
                      q: "",
                      sort: "date",
                      page: 1
                    },
                    className: "text-sm text-primary hover:underline font-medium",
                    "data-ocid": "article.related_view_all_link",
                    children: "View all →"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: relatedArticles.map((related, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ArticleCard,
                {
                  article: related,
                  index: i
                },
                related.id.toString()
              )) })
            ]
          }
        )
      ] }),
      tocItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "aside",
        {
          className: "hidden lg:block",
          "aria-label": "Table of contents",
          "data-ocid": "article.toc_sidebar",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-6 bg-card border border-border rounded-sm p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TocList, { items: tocItems, activeId: activeHeading }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 pt-5 border-t border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3", children: "Share" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: copyLink,
                  className: "w-full gap-2 justify-start",
                  "data-ocid": "article.sidebar_copy_link_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-3.5 h-3.5" }),
                    "Copy Link"
                  ]
                }
              )
            ] })
          ] })
        }
      )
    ] }) })
  ] });
}
export {
  ArticleDetail as default
};
