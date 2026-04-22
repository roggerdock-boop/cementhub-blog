import { c as createLucideIcon, r as reactExports, u as useNavigate, j as jsxRuntimeExports, a as cn, X, S as Skeleton } from "./index-CsT2doPc.js";
import { A as ArticleCard } from "./ArticleCard-CKWED3lc.js";
import { S as Search } from "./search-lEL1t0Y0.js";
import { B as Badge } from "./badge-BnZoISeg.js";
import { u as useLatestArticles, a as usePopularArticles, C as CATEGORY_LABELS } from "./useArticles-jquegvju.js";
import { A as Activity, F as Flame, Z as Zap } from "./zap-BqRo0HZa.js";
import "./CategoryBadge-Vrni7yfv.js";
import "./index-rCuxRx1c.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 16h.01", key: "1drbdi" }],
  ["path", { d: "M16 16h.01", key: "1f9h7w" }],
  [
    "path",
    {
      d: "M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z",
      key: "1iv0i2"
    }
  ],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const Factory = createLucideIcon("factory", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",
      key: "nnexq3"
    }
  ],
  ["path", { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12", key: "mt58a7" }]
];
const Leaf = createLucideIcon("leaf", __iconNode);
function SearchBar({
  placeholder = "Search articles, guides, technical insights...",
  className,
  defaultValue = "",
  onSearch,
  variant = "default",
  focusOnMount
}) {
  const [value, setValue] = reactExports.useState(defaultValue);
  const inputRef = reactExports.useRef(null);
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);
  reactExports.useEffect(() => {
    var _a;
    if (focusOnMount) {
      (_a = inputRef.current) == null ? void 0 : _a.focus();
    }
  }, [focusOnMount]);
  function handleSubmit(e) {
    e.preventDefault();
    const q = value.trim();
    if (!q) return;
    if (onSearch) {
      onSearch(q);
    } else {
      navigate({
        to: "/articles",
        search: { q, category: "", sort: "date", page: 1 }
      });
    }
  }
  function handleClear() {
    var _a;
    setValue("");
    (_a = inputRef.current) == null ? void 0 : _a.focus();
    if (onSearch) onSearch("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      onSubmit: handleSubmit,
      className: cn(
        "relative flex items-center group",
        variant === "hero" ? "max-w-2xl w-full" : "w-full",
        className
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Search,
          {
            className: cn(
              "absolute left-4 pointer-events-none text-muted-foreground transition-smooth",
              variant === "hero" ? "w-5 h-5" : "w-4 h-4"
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: inputRef,
            type: "text",
            value,
            onChange: (e) => setValue(e.target.value),
            placeholder,
            "data-ocid": "search.input",
            className: cn(
              "w-full bg-card border border-border rounded-sm text-foreground placeholder:text-muted-foreground",
              "focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-smooth",
              variant === "hero" ? "pl-12 pr-16 py-4 text-base shadow-sm" : "pl-10 pr-10 py-2.5 text-sm"
            )
          }
        ),
        value && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: handleClear,
            "data-ocid": "search.clear_button",
            className: "absolute right-12 text-muted-foreground hover:text-foreground transition-smooth",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            "data-ocid": "search.submit_button",
            "aria-label": "Search articles",
            className: cn(
              "absolute right-0 flex items-center justify-center font-medium text-sm transition-smooth",
              variant === "hero" ? "right-1 top-1 bottom-1 px-5 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90" : "right-2 text-muted-foreground hover:text-primary px-2 py-1.5"
            ),
            children: variant === "hero" ? "Search" : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" })
          }
        )
      ]
    }
  );
}
const CATEGORIES = [
  {
    key: "RawMill",
    icon: Factory,
    description: "Grinding, blending, and feed preparation for kiln processes.",
    border: "border-primary/20",
    bg: "bg-primary/5",
    color: "text-primary"
  },
  {
    key: "CementMill",
    icon: Activity,
    description: "Clinker grinding, separators, and finish mill optimization.",
    border: "border-accent/20",
    bg: "bg-accent/8",
    color: "text-accent-foreground"
  },
  {
    key: "Kiln",
    icon: Flame,
    description: "Rotary kiln operations, burning, and clinker quality control.",
    border: "border-destructive/20",
    bg: "bg-destructive/5",
    color: "text-destructive"
  },
  {
    key: "AFR",
    icon: Leaf,
    description: "Alternative fuels and raw materials for sustainable production.",
    border: "border-border",
    bg: "bg-secondary",
    color: "text-primary"
  },
  {
    key: "EnergyOptimization",
    icon: Zap,
    description: "Thermal efficiency, power management, and heat recovery.",
    border: "border-primary/15",
    bg: "bg-primary/4",
    color: "text-primary"
  }
];
function ArticleGridSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((key) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-sm border border-border bg-card overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-16" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
          ] })
        ] })
      ]
    },
    key
  )) });
}
function Home() {
  const navigate = useNavigate();
  const { data: latestArticles, isLoading: latestLoading } = useLatestArticles(6);
  const { data: popularArticles, isLoading: popularLoading } = usePopularArticles(6);
  reactExports.useEffect(() => {
    document.title = "CementHub — Cement Engineering Blog";
    const existing = document.querySelector('meta[name="description"]');
    const content = "CementHub is a knowledge-sharing platform for cement engineers and plant operators. Technical articles and guides on kiln operations, raw mill, cement mill, AFR, and energy optimization.";
    if (existing) {
      existing.setAttribute("content", content);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = content;
      document.head.appendChild(meta);
    }
  }, []);
  function handleCategoryClick(category) {
    navigate({
      to: "/articles",
      search: { q: "", category, sort: "date", page: 1 }
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "home.hero.section",
        className: "bg-card border-b border-border",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary uppercase tracking-widest", children: "Engineering Knowledge Hub" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-4xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-foreground leading-[1.05] max-w-4xl mx-auto mb-6", children: [
            "CementHub — ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Knowledge" }),
            " for Cement Engineers"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10", children: "Technical articles, operational guides, and engineering insights for cement plant professionals. Learn, share, and improve." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            SearchBar,
            {
              variant: "hero",
              placeholder: "Search articles, case studies, technical insights..."
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "hero.categories.list",
              className: "flex flex-wrap justify-center gap-2",
              children: [
                CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `hero.category.${cat.key.toLowerCase()}.toggle`,
                    onClick: () => handleCategoryClick(cat.key),
                    className: "px-4 py-1.5 rounded-full text-sm font-medium border border-border bg-background text-foreground hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-smooth cursor-pointer",
                    children: CATEGORY_LABELS[cat.key]
                  },
                  cat.key
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "hero.all_articles.link",
                    onClick: () => navigate({
                      to: "/articles",
                      search: { q: "", category: "", sort: "date", page: 1 }
                    }),
                    className: "inline-flex items-center gap-1 px-4 py-1.5 rounded-full text-sm font-medium border border-border bg-background text-muted-foreground hover:text-primary hover:border-primary/50 transition-smooth cursor-pointer",
                    children: [
                      "All Topics ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3.5 h-3.5" })
                    ]
                  }
                )
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "home.latest.section",
        className: "bg-background py-16 md:py-20",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-article-meta mb-1", children: "Fresh Insights" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold font-display text-foreground", children: "Latest Articles" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": "home.latest.view_all.link",
                onClick: () => navigate({
                  to: "/articles",
                  search: { q: "", category: "", sort: "date", page: 1 }
                }),
                className: "hidden sm:inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline",
                children: [
                  "View all ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            )
          ] }),
          latestLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleGridSkeleton, {}) : latestArticles && latestArticles.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: latestArticles.map((article, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ArticleCard,
            {
              article,
              index: i
            },
            article.id.toString()
          )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "home.latest.empty_state",
              className: "text-center py-16 border border-dashed border-border rounded-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Factory, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-medium", children: "No articles published yet. Check back soon." })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 text-center sm:hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "home.latest.view_all_mobile.link",
              onClick: () => navigate({
                to: "/articles",
                search: { q: "", category: "", sort: "date", page: 1 }
              }),
              className: "inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors",
              children: [
                "View all articles ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "home.popular.section",
        className: "bg-muted/40 py-16 md:py-20 border-t border-border",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-article-meta mb-1", children: "Most Read" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold font-display text-foreground", children: "Popular Articles" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": "home.popular.view_all.link",
                onClick: () => navigate({
                  to: "/articles",
                  search: { q: "", category: "", sort: "date", page: 1 }
                }),
                className: "hidden sm:flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors",
                children: [
                  "View all ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                ]
              }
            )
          ] }),
          popularLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleGridSkeleton, {}) : popularArticles && popularArticles.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: popularArticles.map((article, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ArticleCard,
            {
              article,
              index: i
            },
            article.id.toString()
          )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "home.popular.empty_state",
              className: "text-center py-16 border border-dashed border-border rounded-sm",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-medium", children: "Popular articles will appear once content is published." })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "home.categories.section",
        className: "bg-background py-16 md:py-20 border-t border-border",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-article-meta mb-1", children: "Explore Topics" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl md:text-3xl font-bold font-display text-foreground", children: "Browse by Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed", children: "Deep-dive into specific areas of cement plant operations and engineering." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "home.categories.list",
              className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4",
              children: CATEGORIES.map((cat, i) => {
                const Icon = cat.icon;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `home.category.item.${i + 1}`,
                    onClick: () => handleCategoryClick(cat.key),
                    className: `group flex flex-col items-start text-left p-6 rounded-sm border ${cat.border} ${cat.bg} hover:shadow-md hover:border-primary/40 transition-smooth cursor-pointer w-full`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-sm flex items-center justify-center mb-4 bg-card border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `w-5 h-5 ${cat.color}` }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold font-display text-foreground text-base leading-snug mb-2 group-hover:text-primary transition-colors", children: CATEGORY_LABELS[cat.key] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed flex-1", children: cat.description }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-smooth", children: [
                        "Browse articles ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
                      ] })
                    ]
                  },
                  cat.key
                );
              })
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        "data-ocid": "home.about.section",
        className: "bg-card border-t border-border py-14",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "secondary",
                className: "mb-3 text-xs tracking-widest uppercase",
                children: "Open Knowledge"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl md:text-2xl font-bold font-display text-foreground mb-2", children: "Built by engineers, for engineers." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: "CementHub is a free, independent knowledge base. No consultancy, no paywalls — just well-researched technical content for cement plant professionals worldwide." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "home.cta.browse.button",
                onClick: () => navigate({
                  to: "/articles",
                  search: { q: "", category: "", sort: "date", page: 1 }
                }),
                className: "px-6 py-3 rounded-sm bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-smooth",
                children: "Browse All Articles"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "home.cta.tools.button",
                onClick: () => navigate({ to: "/tools" }),
                className: "px-6 py-3 rounded-sm border border-border bg-background text-foreground font-semibold text-sm hover:border-primary/50 hover:bg-primary/5 transition-smooth",
                children: "Engineering Tools"
              }
            )
          ] })
        ] }) })
      }
    )
  ] });
}
export {
  Home as default
};
