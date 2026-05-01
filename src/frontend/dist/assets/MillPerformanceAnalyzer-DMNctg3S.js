import { j as jsxRuntimeExports, L as Link, r as reactExports } from "./index-CfJShtyR.js";
import { B as Badge } from "./badge-Dzkh34nX.js";
import { C as Card, a as CardHeader, c as CardTitle, b as CardContent } from "./card-C8gl13dV.js";
import { A as ArrowLeft, L as Label, I as Input } from "./label-BZ2b2ql_.js";
import { C as ChartColumn } from "./chart-column-DSYxxddD.js";
import "./index-Dy4WRN1w.js";
const BADGE_STYLES = {
  excellent: "bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-500/30",
  good: "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30",
  average: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
  poor: "bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30"
};
function BenchBadge({
  level,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `${BADGE_STYLES[level]} shrink-0`, children: label });
}
function FormulaTag({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded bg-muted/60 border border-border px-3 py-2 mt-3 text-xs font-mono text-muted-foreground leading-relaxed whitespace-pre-wrap", children });
}
function GaugeBar({
  value,
  min,
  max,
  optimalStart,
  optimalEnd
}) {
  const clamp = (v) => Math.min(100, Math.max(0, v));
  const pct = clamp((value - min) / (max - min) * 100);
  const oStart = clamp((optimalStart - min) / (max - min) * 100);
  const oEnd = clamp((optimalEnd - min) / (max - min) * 100);
  const inZone = value >= optimalStart && value <= optimalEnd;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-4 bg-muted rounded-full overflow-hidden border border-border mt-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute top-0 h-full",
        style: {
          left: `${oStart}%`,
          width: `${oEnd - oStart}%`,
          background: "oklch(0.55 0.12 140 / 0.28)"
        }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `absolute top-0 left-0 h-full rounded-full transition-all duration-500 ${inZone ? "bg-green-500" : "bg-yellow-500"}`,
        style: { width: `${pct}%` }
      }
    )
  ] });
}
function ResultValue({
  value,
  unit,
  decimals = 1
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-1.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-bold font-mono text-foreground", children: value.toFixed(decimals) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base text-muted-foreground mb-0.5", children: unit })
  ] });
}
function SeparatorEfficiencyCalc() {
  const [feedF, setFeedF] = reactExports.useState("90");
  const [rejectR, setRejectR] = reactExports.useState("50");
  const [productT, setProductT] = reactExports.useState("5");
  const result = reactExports.useMemo(() => {
    const F = Number.parseFloat(feedF);
    const R = Number.parseFloat(rejectR);
    const T = Number.parseFloat(productT);
    if (!Number.isFinite(F) || !Number.isFinite(R) || !Number.isFinite(T))
      return null;
    const denom = F - T;
    if (denom === 0) return null;
    const se = (F - R) / denom * 100;
    return Number.isFinite(se) ? se : null;
  }, [feedF, rejectR, productT]);
  function getLevel(v) {
    if (v > 70) return "good";
    if (v >= 50) return "average";
    return "poor";
  }
  function getBenchLabel(v) {
    if (v > 70) return "Good (>70%)";
    if (v >= 50) return "Average (50–70%)";
    return "Poor (<50%)";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "mill_calc1.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-lg font-semibold", children: "Separator Efficiency" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Evaluate how well the separator classifies fine from coarse particles" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "se_F", children: "Feed Fineness F (%)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "se_F",
              type: "number",
              min: "0",
              max: "100",
              placeholder: "e.g. 90",
              value: feedF,
              onChange: (e) => setFeedF(e.target.value),
              "data-ocid": "mill_calc1.feed_fineness.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "se_R", children: "Reject Fineness R (%)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "se_R",
              type: "number",
              min: "0",
              max: "100",
              placeholder: "e.g. 50",
              value: rejectR,
              onChange: (e) => setRejectR(e.target.value),
              "data-ocid": "mill_calc1.reject_fineness.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "se_T", children: "Product Fineness T (%)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "se_T",
              type: "number",
              min: "0",
              max: "100",
              placeholder: "e.g. 5",
              value: productT,
              onChange: (e) => setProductT(e.target.value),
              "data-ocid": "mill_calc1.product_fineness.input"
            }
          )
        ] })
      ] }),
      result !== null ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "rounded-lg bg-muted/30 border border-border p-4 space-y-3",
          "data-ocid": "mill_calc1.result",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1", children: "Separator Efficiency" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ResultValue, { value: result, unit: "%" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                BenchBadge,
                {
                  level: getLevel(result),
                  label: getBenchLabel(result)
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              GaugeBar,
              {
                value: result,
                min: 0,
                max: 100,
                optimalStart: 70,
                optimalEnd: 95
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Good: >70%  |  Average: 50–70%  |  Poor: <50%" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { children: `SE (%) = (F − R) / (F − T) × 100
       = (${feedF} − ${rejectR}) / (${feedF} − ${productT}) × 100
       = ${result.toFixed(2)}%` })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "rounded-lg bg-muted/30 border border-dashed border-border p-6 text-center",
          "data-ocid": "mill_calc1.empty_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter valid fineness values to see result" })
        }
      )
    ] })
  ] });
}
function CircLoadAndSpecificEnergyCalc() {
  const [feedRate, setFeedRate] = reactExports.useState("180");
  const [productRate, setProductRate] = reactExports.useState("100");
  const [millPower, setMillPower] = reactExports.useState("4000");
  const [throughput, setThroughput] = reactExports.useState("100");
  const results = reactExports.useMemo(() => {
    const feed = Number.parseFloat(feedRate);
    const product = Number.parseFloat(productRate);
    const power = Number.parseFloat(millPower);
    const tp = Number.parseFloat(throughput);
    const cl = Number.isFinite(feed) && Number.isFinite(product) && product > 0 ? (feed - product) / product * 100 : null;
    const sec = Number.isFinite(power) && Number.isFinite(tp) && tp > 0 ? power / tp : null;
    return {
      cl: cl !== null && Number.isFinite(cl) ? cl : null,
      sec: sec !== null && Number.isFinite(sec) ? sec : null
    };
  }, [feedRate, productRate, millPower, throughput]);
  function getClLevel(v) {
    if (v >= 150 && v <= 300) return "good";
    if (v >= 100 && v < 150 || v > 300 && v <= 400) return "average";
    return "poor";
  }
  function getClLabel(v) {
    if (v >= 150 && v <= 300) return "Good (150–300%)";
    if (v > 300 && v <= 400) return "High (300–400%)";
    if (v >= 100) return "Low (100–150%)";
    return "Poor (<100%)";
  }
  function getSecLevel(v) {
    if (v < 25) return "excellent";
    if (v <= 40) return "good";
    if (v <= 50) return "average";
    return "poor";
  }
  function getSecLabel(v) {
    if (v < 25) return "Excellent (<25)";
    if (v <= 40) return "Good (25–40)";
    if (v <= 50) return "Average (40–50)";
    return "Poor (>50)";
  }
  const hasAnyResult = results.cl !== null || results.sec !== null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "mill_calc2.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-lg font-semibold", children: "Circulating Load & Specific Energy" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Measure internal recirculation and energy consumed per ton of product" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cl_feed", children: "Mill Feed Rate (t/h)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "cl_feed",
              type: "number",
              min: "0",
              placeholder: "e.g. 180",
              value: feedRate,
              onChange: (e) => setFeedRate(e.target.value),
              "data-ocid": "mill_calc2.feed_rate.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cl_product", children: "Mill Product Rate (t/h)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "cl_product",
              type: "number",
              min: "0",
              placeholder: "e.g. 100",
              value: productRate,
              onChange: (e) => setProductRate(e.target.value),
              "data-ocid": "mill_calc2.product_rate.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cl_power", children: "Mill Power (kW)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "cl_power",
              type: "number",
              min: "0",
              placeholder: "e.g. 4000",
              value: millPower,
              onChange: (e) => setMillPower(e.target.value),
              "data-ocid": "mill_calc2.mill_power.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cl_throughput", children: "Mill Throughput (t/h)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "cl_throughput",
              type: "number",
              min: "0",
              placeholder: "e.g. 100",
              value: throughput,
              onChange: (e) => setThroughput(e.target.value),
              "data-ocid": "mill_calc2.throughput.input"
            }
          )
        ] })
      ] }),
      hasAnyResult ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
          "data-ocid": "mill_calc2.results",
          children: [
            results.cl !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/30 border border-border p-4 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1", children: "Circulating Load" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ResultValue, { value: results.cl, unit: "%" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  BenchBadge,
                  {
                    level: getClLevel(results.cl),
                    label: getClLabel(results.cl)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                GaugeBar,
                {
                  value: results.cl,
                  min: 0,
                  max: 500,
                  optimalStart: 150,
                  optimalEnd: 300
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Good: 150–300% | Avg: 100–400%" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { children: `CL (%) = (Feed − Product) / Product × 100
       = (${feedRate} − ${productRate}) / ${productRate} × 100
       = ${results.cl.toFixed(2)}%` })
            ] }),
            results.sec !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/30 border border-border p-4 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1", children: "Specific Energy" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    ResultValue,
                    {
                      value: results.sec,
                      unit: "kWh/t",
                      decimals: 2
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  BenchBadge,
                  {
                    level: getSecLevel(results.sec),
                    label: getSecLabel(results.sec)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                GaugeBar,
                {
                  value: results.sec,
                  min: 0,
                  max: 80,
                  optimalStart: 25,
                  optimalEnd: 40
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "<25 excellent | 25–40 good | >50 poor" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { children: `SEC (kWh/t) = Power (kW) / Throughput (t/h)
           = ${millPower} / ${throughput}
           = ${results.sec.toFixed(2)} kWh/t` })
            ] })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "rounded-lg bg-muted/30 border border-dashed border-border p-6 text-center",
          "data-ocid": "mill_calc2.empty_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter valid flow rates and power values to see results" })
        }
      )
    ] })
  ] });
}
function BondGrindingCalc() {
  const [wi, setWi] = reactExports.useState("14");
  const [p80, setP80] = reactExports.useState("45");
  const [f80, setF80] = reactExports.useState("2000");
  const [actualSec, setActualSec] = reactExports.useState("40");
  const results = reactExports.useMemo(() => {
    const Wi = Number.parseFloat(wi);
    const P80 = Number.parseFloat(p80);
    const F80 = Number.parseFloat(f80);
    const sec = Number.parseFloat(actualSec);
    if (!Number.isFinite(Wi) || !Number.isFinite(P80) || !Number.isFinite(F80)) {
      return null;
    }
    if (P80 <= 0 || F80 <= 0) return null;
    const bondEnergy = Wi * (10 / Math.sqrt(P80) - 10 / Math.sqrt(F80));
    const reductionRatio = F80 / P80;
    const grindEff = Number.isFinite(sec) && sec > 0 ? bondEnergy / sec * 100 : null;
    return {
      bondEnergy: Number.isFinite(bondEnergy) ? bondEnergy : null,
      reductionRatio: Number.isFinite(reductionRatio) ? reductionRatio : null,
      grindEff: grindEff !== null && Number.isFinite(grindEff) ? grindEff : null,
      p80Term: (10 / Math.sqrt(P80)).toFixed(4),
      f80Term: (10 / Math.sqrt(F80)).toFixed(4)
    };
  }, [wi, p80, f80, actualSec]);
  function getGeLevel(v) {
    if (v > 80) return "good";
    if (v >= 60) return "average";
    return "poor";
  }
  function getGeLabel(v) {
    if (v > 80) return "Good (>80%)";
    if (v >= 60) return "Average (60–80%)";
    return "Poor (<60%)";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "mill_calc3.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-lg font-semibold", children: "Bond Energy & Grinding Efficiency" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Calculate theoretical grinding energy and compare to actual consumption" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "be_wi", children: "Bond Work Index Wi (kWh/t)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "be_wi",
              type: "number",
              min: "0",
              placeholder: "e.g. 14",
              value: wi,
              onChange: (e) => setWi(e.target.value),
              "data-ocid": "mill_calc3.bond_wi.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "be_p80", children: "Product P80 (µm)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "be_p80",
              type: "number",
              min: "0",
              placeholder: "e.g. 45",
              value: p80,
              onChange: (e) => setP80(e.target.value),
              "data-ocid": "mill_calc3.product_p80.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "be_f80", children: "Feed F80 (µm)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "be_f80",
              type: "number",
              min: "0",
              placeholder: "e.g. 2000",
              value: f80,
              onChange: (e) => setF80(e.target.value),
              "data-ocid": "mill_calc3.feed_f80.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "be_sec", children: "Actual Specific Energy (kWh/t)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "be_sec",
              type: "number",
              min: "0",
              placeholder: "e.g. 40",
              value: actualSec,
              onChange: (e) => setActualSec(e.target.value),
              "data-ocid": "mill_calc3.actual_sec.input"
            }
          )
        ] })
      ] }),
      results !== null ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", "data-ocid": "mill_calc3.results", children: [
        results.bondEnergy !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/30 border border-border p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Bond Energy (W)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultValue,
              {
                value: results.bondEnergy,
                unit: "kWh/t",
                decimals: 3
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { children: `W = Wi × (10/√P80 − 10/√F80)
  = ${wi} × (${results.p80Term} − ${results.f80Term})
  = ${results.bondEnergy.toFixed(3)} kWh/t` })
        ] }),
        results.reductionRatio !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/30 border border-border p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Reduction Ratio" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-bold font-mono text-foreground", children: results.reductionRatio.toFixed(1) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base text-muted-foreground mb-0.5", children: ":1" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { children: `RR = F80 / P80
   = ${f80} / ${p80}
   = ${results.reductionRatio.toFixed(1)} : 1` })
        ] }),
        results.grindEff !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/30 border border-border p-4 space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold mb-1", children: "Grinding Efficiency" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ResultValue, { value: results.grindEff, unit: "%" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              BenchBadge,
              {
                level: getGeLevel(results.grindEff),
                label: getGeLabel(results.grindEff)
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            GaugeBar,
            {
              value: results.grindEff,
              min: 0,
              max: 150,
              optimalStart: 80,
              optimalEnd: 110
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: ">80% excellent | 60–80% good | <60% poor | >100% better than Bond predicts" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { children: `GE (%) = Bond Energy / Actual SEC × 100
       = ${(results.bondEnergy ?? 0).toFixed(3)} / ${actualSec} × 100
       = ${results.grindEff.toFixed(2)}%` })
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "rounded-lg bg-muted/30 border border-dashed border-border p-6 text-center",
          "data-ocid": "mill_calc3.empty_state",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter valid particle size values to see results" })
        }
      )
    ] })
  ] });
}
function MillPerformanceAnalyzer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/tools",
          className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-5",
          "data-ocid": "mill_analyzer.back_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
            " Back to Tools"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide font-semibold", children: "Cement Mill" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold font-display text-foreground", children: "Mill Performance Analyzer" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-2xl mt-2", children: "Select a specific calculation below. Each card is self-contained — enter only the inputs it needs and get an instant result with benchmarks." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SeparatorEfficiencyCalc, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircLoadAndSpecificEnergyCalc, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(BondGrindingCalc, {})
    ] })
  ] });
}
export {
  MillPerformanceAnalyzer as default
};
