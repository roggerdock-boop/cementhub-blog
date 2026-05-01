import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, b as useSearch, u as useNavigate, r as reactExports, X, S as Skeleton } from "./index-CfJShtyR.js";
import { A as ArticleCard } from "./ArticleCard-BrfWnYCC.js";
import { C as CategoryChip } from "./CategoryBadge-RoE2iUIq.js";
import { C as ChevronRight } from "./chevron-right-BrOhgSPc.js";
import { b as useSearchArticles, c as usePublishedArticles, C as CATEGORY_LABELS, S as SortBy, d as Category } from "./useArticles-BhCzzr-V.js";
import { S as Search } from "./search-oxmuWGnr.js";
import { C as ChevronDown } from "./chevron-down-ecPgUlnE.js";
import "./user-CkKEPjsD.js";
import "./backend-DOIdhr00.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode$1);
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
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode);
function Pagination({
  page,
  totalPages,
  onPageChange,
  className
}) {
  if (totalPages <= 1) return null;
  const pages = buildPageNumbers(page, totalPages);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "nav",
    {
      "aria-label": "Pagination",
      className: cn("flex items-center justify-center gap-1", className),
      "data-ocid": "pagination",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onPageChange(page - 1),
            disabled: page === 1,
            "data-ocid": "pagination.pagination_prev",
            "aria-label": "Previous page",
            className: "flex items-center justify-center w-9 h-9 rounded-sm border border-border text-foreground disabled:opacity-40 hover:bg-muted disabled:cursor-not-allowed transition-smooth",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
          }
        ),
        pages.map((p, i) => {
          const key = p === "..." ? `ellipsis-${i}` : String(p);
          return p === "..." ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "flex items-center justify-center w-9 h-9 text-muted-foreground text-sm",
              children: "…"
            },
            key
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onPageChange(p),
              "data-ocid": `pagination.item.${p}`,
              "aria-current": p === page ? "page" : void 0,
              className: cn(
                "flex items-center justify-center w-9 h-9 rounded-sm border text-sm font-medium transition-smooth",
                p === page ? "bg-primary text-primary-foreground border-primary" : "border-border text-foreground hover:bg-muted"
              ),
              children: p
            },
            key
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onPageChange(page + 1),
            disabled: page === totalPages,
            "data-ocid": "pagination.pagination_next",
            "aria-label": "Next page",
            className: "flex items-center justify-center w-9 h-9 rounded-sm border border-border text-foreground disabled:opacity-40 hover:bg-muted disabled:cursor-not-allowed transition-smooth",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
          }
        )
      ]
    }
  );
}
function buildPageNumbers(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  if (current > 3) pages.push("...");
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (current < total - 2) pages.push("...");
  pages.push(total);
  return pages;
}
const PAGE_SIZE = 10;
const ALL_CATEGORIES = Object.values(Category);
const SORT_OPTIONS = [
  { label: "Newest", value: "date" },
  { label: "Most Popular", value: "viewCount" },
  { label: "A–Z", value: "alpha" }
];
function toSortBy(sort) {
  if (sort === "viewCount") return SortBy.viewCount;
  return SortBy.date;
}
function sortAlpha(articles) {
  return [...articles].sort((a, b) => a.title.localeCompare(b.title));
}
function ArticleGridSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: Array.from({ length: PAGE_SIZE }).map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-sm border border-border bg-card overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-video w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-2.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2 mt-3" })
        ] })
      ]
    },
    i
  )) });
}
function FilterTag({
  label,
  onRemove,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-primary/10 text-primary text-sm font-medium",
      "data-ocid": ocid,
      children: [
        label,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: onRemove,
            "aria-label": `Remove ${label} filter`,
            className: "hover:text-primary/70 transition-colors",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3" })
          }
        )
      ]
    }
  );
}
function SortDropdown({
  value,
  onChange
}) {
  var _a;
  const [open, setOpen] = reactExports.useState(false);
  const ref = reactExports.useRef(null);
  const currentLabel = ((_a = SORT_OPTIONS.find((o) => o.value === value)) == null ? void 0 : _a.label) ?? "Newest";
  reactExports.useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target))
        setOpen(false);
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref, className: "relative", "data-ocid": "sort.select", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((p) => !p),
        className: "flex items-center gap-2 px-3 py-2 rounded-sm border border-border bg-card text-sm text-foreground hover:border-primary/50 transition-smooth",
        "aria-label": "Sort articles",
        "aria-expanded": open,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs uppercase tracking-wide hidden sm:inline", children: "Sort:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: currentLabel }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-4 h-4 text-muted-foreground" })
        ]
      }
    ),
    open && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-0 top-full mt-1 z-20 min-w-[160px] rounded-sm border border-border bg-card shadow-lg py-1", children: SORT_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": `sort.item.${opt.value}`,
        onClick: () => {
          onChange(opt.value);
          setOpen(false);
        },
        className: `w-full text-left px-4 py-2 text-sm transition-colors hover:bg-muted ${opt.value === value ? "text-primary font-semibold" : "text-foreground"}`,
        children: opt.label
      },
      opt.value
    )) })
  ] });
}
function Articles() {
  var _a, _b, _c;
  const search = useSearch({ from: "/articles" });
  const navigate = useNavigate();
  const q = search.q ?? "";
  const category = search.category ?? "";
  const sort = search.sort ?? "date";
  const page = search.page ?? 1;
  const [inputValue, setInputValue] = reactExports.useState(q);
  const debounceRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    setInputValue(q);
  }, [q]);
  const handleSearchChange = reactExports.useCallback(
    (value) => {
      setInputValue(value);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        navigate({
          to: "/articles",
          search: { q: value, category, sort, page: 1 }
        });
      }, 300);
    },
    [navigate, category, sort]
  );
  function setCategory(cat) {
    navigate({ to: "/articles", search: { q, category: cat, sort, page: 1 } });
  }
  function setSort(s) {
    navigate({ to: "/articles", search: { q, category, sort: s, page: 1 } });
  }
  function setPage(p) {
    navigate({ to: "/articles", search: { q, category, sort, page: p } });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const isSearching = q.trim().length > 1;
  const searchResults = useSearchArticles(q);
  const listFilter = {
    category: category ? category : void 0,
    sortBy: toSortBy(sort)
  };
  const listResults = usePublishedArticles({
    ...listFilter,
    page: page - 1,
    pageSize: PAGE_SIZE
  });
  const isLoading = isSearching ? searchResults.isLoading : listResults.isLoading;
  let articles = isSearching ? searchResults.data ?? [] : ((_a = listResults.data) == null ? void 0 : _a.articles) ?? [];
  if (sort === "alpha") {
    articles = sortAlpha(articles);
  }
  if (isSearching && category) {
    articles = articles.filter((a) => a.category === category);
  }
  const totalItems = isSearching ? articles.length : Number(((_b = listResults.data) == null ? void 0 : _b.total) ?? 0);
  const totalPages = isSearching ? Math.ceil(articles.length / PAGE_SIZE) : Math.ceil(totalItems / PAGE_SIZE);
  const displayArticles = isSearching ? articles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) : articles;
  const hasActiveFilters = !!q || !!category || sort !== "date";
  const metaTitle = hasActiveFilters ? `Articles — CementHub${category ? ` · ${CATEGORY_LABELS[category]}` : ""}${q ? ` · "${q}"` : ""}` : "Articles — CementHub";
  reactExports.useEffect(() => {
    document.title = metaTitle;
  }, [metaTitle]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-4xl font-bold font-display text-foreground tracking-tight", children: "All Articles" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground text-base max-w-xl", children: "Technical guides, operational insights, and engineering best practices for cement industry professionals." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 relative flex items-center max-w-2xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-4 w-4 h-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "text",
            value: inputValue,
            onChange: (e) => handleSearchChange(e.target.value),
            placeholder: "Search articles, guides, technical insights...",
            "data-ocid": "articles.search_input",
            className: "w-full pl-10 pr-10 py-2.5 text-sm bg-card border border-border rounded-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-smooth"
          }
        ),
        inputValue && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => handleSearchChange(""),
            "data-ocid": "articles.search_clear",
            className: "absolute right-3 text-muted-foreground hover:text-foreground transition-smooth",
            "aria-label": "Clear search",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:block w-56 flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sticky top-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "w-4 h-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground uppercase tracking-wide", children: "Categories" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "category.filter.all",
              onClick: () => setCategory(""),
              className: `text-left px-3 py-2 rounded-sm text-sm font-medium transition-smooth ${!category ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"}`,
              children: "All Categories"
            }
          ),
          ALL_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `category.filter.${cat.toLowerCase()}`,
              onClick: () => setCategory(cat),
              className: `text-left px-3 py-2 rounded-sm text-sm font-medium transition-smooth ${category === cat ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"}`,
              children: CATEGORY_LABELS[cat]
            },
            cat
          ))
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:hidden mb-5 overflow-x-auto pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 min-w-max", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "category.filter.all",
              onClick: () => setCategory(""),
              className: `px-4 py-1.5 rounded-sm text-sm font-medium border transition-smooth ${!category ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:border-primary/50"}`,
              children: "All"
            }
          ),
          ALL_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            CategoryChip,
            {
              category: cat,
              active: category === cat,
              onClick: () => setCategory(cat)
            },
            cat
          ))
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-sm text-muted-foreground",
              "data-ocid": "articles.result_count",
              children: isLoading ? "Loading…" : `${totalItems} article${totalItems !== 1 ? "s" : ""}${q ? ` for "${q}"` : ""}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SortDropdown, { value: sort, onChange: setSort })
        ] }),
        hasActiveFilters && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-wrap items-center gap-2 mb-5",
            "data-ocid": "articles.active_filters",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Filters:" }),
              q && /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterTag,
                {
                  label: `Search: "${q}"`,
                  ocid: "articles.filter_tag.search",
                  onRemove: () => navigate({
                    to: "/articles",
                    search: { q: "", category, sort, page: 1 }
                  })
                }
              ),
              category && /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterTag,
                {
                  label: CATEGORY_LABELS[category],
                  ocid: "articles.filter_tag.category",
                  onRemove: () => setCategory("")
                }
              ),
              sort !== "date" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterTag,
                {
                  label: `Sort: ${(_c = SORT_OPTIONS.find((o) => o.value === sort)) == null ? void 0 : _c.label}`,
                  ocid: "articles.filter_tag.sort",
                  onRemove: () => setSort("date")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "articles.clear_all_filters",
                  onClick: () => navigate({
                    to: "/articles",
                    search: { q: "", category: "", sort: "date", page: 1 }
                  }),
                  className: "text-xs text-muted-foreground hover:text-foreground underline transition-colors",
                  children: "Clear all"
                }
              )
            ]
          }
        ),
        isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "articles.loading_state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArticleGridSkeleton, {}) }),
        !isLoading && displayArticles.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-col items-center justify-center py-20 text-center",
            "data-ocid": "articles.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-8 h-8 text-muted-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold font-display text-foreground mb-2", children: "No articles found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm mb-6", children: q ? `No results for "${q}". Try different keywords or remove the search filter.` : category ? `No articles in ${CATEGORY_LABELS[category]} yet. Check back soon.` : "No articles available. Check back soon." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "articles.empty_cta",
                  onClick: () => navigate({
                    to: "/articles",
                    search: { q: "", category: "", sort: "date", page: 1 }
                  }),
                  className: "px-4 py-2 rounded-sm bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-smooth",
                  children: "Browse all articles"
                }
              )
            ]
          }
        ),
        !isLoading && displayArticles.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
              "data-ocid": "articles.list",
              children: displayArticles.map((article, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ArticleCard,
                {
                  article,
                  index: (page - 1) * PAGE_SIZE + i
                },
                article.id.toString()
              ))
            }
          ),
          totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Pagination,
            {
              page,
              totalPages,
              onPageChange: setPage
            }
          ) })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  Articles as default
};
