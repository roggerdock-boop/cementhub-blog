import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-CfJShtyR.js";
import { B as Badge } from "./badge-Dzkh34nX.js";
import { B as Button } from "./button-BAbB-VqF.js";
import { C as Card, a as CardHeader, b as CardContent } from "./card-C8gl13dV.js";
import { F as Flame } from "./flame-z7eY7NXL.js";
import { F as FlaskConical } from "./flask-conical-DlFcUmVc.js";
import { Z as Zap } from "./zap-D7gzATyO.js";
import { C as ChartColumn } from "./chart-column-DSYxxddD.js";
import { A as Activity } from "./activity-BHFlcuVZ.js";
import "./index-Dy4WRN1w.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode);
const TOOLS = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-7 w-7 text-primary" }),
    name: "Kiln Thermal Calculator",
    description: "Perform detailed heat balance calculations and evaluate thermal efficiency across your rotary kiln system. Identify heat losses and benchmark against industry standards.",
    category: "Kiln",
    href: "/tools/kiln-thermal"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-7 w-7 text-primary" }),
    name: "Raw Mix Designer",
    description: "Calculate raw material blending proportions, LSF, silica ratio, and alumina ratio to achieve target clinker chemistry. Includes Bogue clinker phase calculations.",
    category: "Raw Mill",
    href: "/tools/raw-mix"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-7 w-7 text-primary" }),
    name: "Energy Optimizer",
    description: "Benchmark specific heat consumption and electrical energy usage against best-in-class cement plants. Pinpoint energy waste areas with KPI comparison charts.",
    category: "Energy",
    href: "/tools/energy-optimizer"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-7 w-7 text-primary" }),
    name: "Mill Performance Analyzer",
    description: "Evaluate separator efficiency, circulating load, and grinding metrics for ball mills. Diagnose bottlenecks with visual gauge indicators and benchmark ratings.",
    category: "Cement Mill",
    href: "/tools/mill-performance"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-7 w-7 text-primary" }),
    name: "Emissions Tracker",
    description: "Track and report CO₂, NOx, and SO₂ emissions from your cement production line. Color-coded compliance reporting against EU BAT reference limits.",
    category: "AFR",
    href: "/tools/emissions-tracker"
  }
];
function Tools() {
  reactExports.useEffect(() => {
    document.title = "Tools — CementHub";
    const metaDesc = document.querySelector('meta[name="description"]');
    const content = "Free engineering calculators and tools for cement plant optimization — kiln thermal balance, raw mix design, energy benchmarking, mill analysis, and emissions tracking.";
    if (metaDesc) {
      metaDesc.setAttribute("content", content);
    } else {
      const meta = document.createElement("meta");
      meta.name = "description";
      meta.content = content;
      document.head.appendChild(meta);
    }
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-article-meta mb-3", children: "Engineering Resources" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-article-title mb-4", children: "Engineering Tools" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-muted-foreground leading-relaxed", children: "Practical calculators and tools for cement plant optimization" })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
        "data-ocid": "tools.list",
        children: TOOLS.map((tool, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "card-elevated flex flex-col hover:shadow-md transition-smooth",
            "data-ocid": `tools.item.${index + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-lg bg-primary/10 border border-primary/15 flex items-center justify-center flex-shrink-0", children: tool.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: "bg-accent/10 text-accent-foreground border border-accent/20 hover:bg-accent/10 font-semibold text-xs",
                      "data-ocid": `tools.active_badge.${index + 1}`,
                      children: "Active"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-bold text-foreground leading-snug", children: tool.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-category w-fit", children: tool.category })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "flex flex-col flex-1 pt-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed flex-1 mb-5", children: tool.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: tool.href,
                    "data-ocid": `tools.launch_button.${index + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { className: "w-full", variant: "default", children: "Open Calculator" })
                  }
                )
              ] })
            ]
          },
          tool.name
        ))
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-muted/40 border-t border-border",
        "data-ocid": "tools.suggest_section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-6 w-6 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-3", children: "Suggest a Tool" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-6", children: "Have a specific calculator or engineering tool in mind? We build based on what the community needs most. Share your idea and help shape what we develop next." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: "mailto:tools@cementhub.com?subject=Tool%20Suggestion",
              className: "inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold text-sm transition-smooth hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "data-ocid": "tools.suggest_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "h-4 w-4" }),
                "tools@cementhub.com"
              ]
            }
          )
        ] }) })
      }
    )
  ] });
}
export {
  Tools as default
};
