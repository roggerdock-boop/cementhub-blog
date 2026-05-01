import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, r as reactExports } from "./index-CfJShtyR.js";
import { B as Badge } from "./badge-Dzkh34nX.js";
import { C as Card, a as CardHeader, c as CardTitle, b as CardContent } from "./card-C8gl13dV.js";
import { A as ArrowLeft, L as Label, I as Input } from "./label-BZ2b2ql_.js";
import { F as Flame } from "./flame-z7eY7NXL.js";
import "./index-Dy4WRN1w.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode);
function BenchmarkBadge({ level }) {
  const map = {
    excellent: {
      label: "Excellent",
      cls: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30"
    },
    good: {
      label: "Good",
      cls: "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30"
    },
    average: {
      label: "Average",
      cls: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30"
    },
    poor: {
      label: "Poor",
      cls: "bg-destructive/15 text-destructive border-destructive/30"
    }
  };
  const { label, cls } = map[level];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: cls, children: label });
}
function FormulaTag({ formula }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded font-mono mt-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "h-3 w-3 shrink-0" }),
    formula
  ] });
}
function ResultBlock({
  label,
  value,
  unit,
  formula,
  level
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-primary/5 border border-primary/10 px-4 py-3 space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: label }),
      level && /* @__PURE__ */ jsxRuntimeExports.jsx(BenchmarkBadge, { level })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold font-display text-foreground tabular-nums", children: [
      value,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-normal text-muted-foreground", children: unit })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { formula })
  ] });
}
function EmptyResult({ hint }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-muted/40 border border-border px-4 py-5 text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-7 w-7 text-muted-foreground/30 mx-auto mb-2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: hint })
  ] });
}
function TotalHeatInputCalc() {
  const [fuel, setFuel] = reactExports.useState("");
  const [cv, setCv] = reactExports.useState("");
  const [clinker, setClinker] = reactExports.useState("");
  const fuelN = Number.parseFloat(fuel);
  const cvN = Number.parseFloat(cv);
  const clinkerN = Number.parseFloat(clinker);
  const ready = Number.isFinite(fuelN) && fuelN > 0 && Number.isFinite(cvN) && cvN > 0 && Number.isFinite(clinkerN) && clinkerN > 0;
  let result = "";
  let level;
  if (ready) {
    const val = fuelN * cvN / (clinkerN * 1e3);
    result = val.toFixed(1);
    if (val < 700) level = "excellent";
    else if (val < 800) level = "good";
    else if (val <= 1e3) level = "average";
    else level = "poor";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "kiln_mini.heat_input.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold", children: "1" }),
        "Total Heat Input"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Calculate heat supplied per kg of clinker produced" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "thi-fuel", children: "Fuel Consumption (kg/h)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "thi-fuel",
              type: "number",
              min: "0",
              placeholder: "e.g. 12000",
              value: fuel,
              onChange: (e) => setFuel(e.target.value),
              "data-ocid": "kiln_mini.heat_input.fuel.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "thi-cv", children: "Calorific Value (kcal/kg)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "thi-cv",
              type: "number",
              min: "0",
              placeholder: "e.g. 6000 (coal), 8500 (petcoke)",
              value: cv,
              onChange: (e) => setCv(e.target.value),
              "data-ocid": "kiln_mini.heat_input.cv.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "thi-clinker", children: "Clinker Production (t/h)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "thi-clinker",
              type: "number",
              min: "0",
              placeholder: "e.g. 150",
              value: clinker,
              onChange: (e) => setClinker(e.target.value),
              "data-ocid": "kiln_mini.heat_input.clinker.input"
            }
          )
        ] })
      ] }),
      ready ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        ResultBlock,
        {
          label: "Total Heat Input",
          value: result,
          unit: "kcal/kg clinker",
          formula: "(Fuel × CV) / (Clinker × 1000)",
          level
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyResult, { hint: "Enter all three values to calculate" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground space-y-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground/70", children: "Benchmarks:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-emerald-600 dark:text-emerald-400", children: "<700" }),
          " ",
          "Excellent ·",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 dark:text-green-400", children: "700–800" }),
          " ",
          "Good ·",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow-600 dark:text-yellow-400", children: "800–1000" }),
          " ",
          "Average · ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: ">1000" }),
          " Poor"
        ] })
      ] })
    ] })
  ] });
}
function ExhaustGasHeatLossCalc() {
  const [gasVol, setGasVol] = reactExports.useState("");
  const [cp, setCp] = reactExports.useState("0.33");
  const [exitTemp, setExitTemp] = reactExports.useState("");
  const [ambTemp, setAmbTemp] = reactExports.useState("20");
  const gasVolN = Number.parseFloat(gasVol);
  const cpN = Number.parseFloat(cp) || 0.33;
  const exitN = Number.parseFloat(exitTemp);
  const ambN = Number.parseFloat(ambTemp) || 20;
  const ready = Number.isFinite(gasVolN) && gasVolN > 0 && Number.isFinite(exitN) && exitN > ambN;
  let result = "";
  let level;
  if (ready) {
    const val = gasVolN * cpN * (exitN - ambN);
    result = val.toFixed(1);
    if (val < 150) level = "excellent";
    else if (val <= 250) level = "good";
    else if (val <= 350) level = "average";
    else level = "poor";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "kiln_mini.exhaust_loss.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold", children: "2" }),
        "Exhaust Gas Heat Loss"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Calculate heat lost through kiln exhaust gases" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ehl-gasvol", children: "Gas Volume (Nm³/kg clinker)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ehl-gasvol",
              type: "number",
              min: "0",
              step: "0.01",
              placeholder: "e.g. 1.4",
              value: gasVol,
              onChange: (e) => setGasVol(e.target.value),
              "data-ocid": "kiln_mini.exhaust_loss.gas_vol.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ehl-cp", children: "Specific Heat of Gas (kcal/Nm³/°C)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ehl-cp",
              type: "number",
              min: "0",
              step: "0.01",
              placeholder: "default 0.33",
              value: cp,
              onChange: (e) => setCp(e.target.value),
              "data-ocid": "kiln_mini.exhaust_loss.cp.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ehl-exit", children: "Exit Temp (°C)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "ehl-exit",
                type: "number",
                placeholder: "e.g. 320",
                value: exitTemp,
                onChange: (e) => setExitTemp(e.target.value),
                "data-ocid": "kiln_mini.exhaust_loss.exit_temp.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ehl-amb", children: "Ambient Temp (°C)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "ehl-amb",
                type: "number",
                placeholder: "default 20",
                value: ambTemp,
                onChange: (e) => setAmbTemp(e.target.value),
                "data-ocid": "kiln_mini.exhaust_loss.amb_temp.input"
              }
            )
          ] })
        ] })
      ] }),
      ready ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        ResultBlock,
        {
          label: "Exhaust Gas Heat Loss",
          value: result,
          unit: "kcal/kg clinker",
          formula: "Gas Vol × Cp × (T_exit − T_ambient)",
          level
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyResult, { hint: "Enter Gas Volume and Exit Temperature to calculate" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground space-y-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground/70", children: "Benchmarks:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-emerald-600 dark:text-emerald-400", children: "<150" }),
          " ",
          "Excellent ·",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 dark:text-green-400", children: "150–250" }),
          " ",
          "Good ·",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow-600 dark:text-yellow-400", children: "250–350" }),
          " ",
          "Average · ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: ">350" }),
          " Poor — lower is better"
        ] })
      ] })
    ] })
  ] });
}
function RadiationLossCalc() {
  const [totalHeat, setTotalHeat] = reactExports.useState("");
  const [lossFactor, setLossFactor] = reactExports.useState("7");
  const totalN = Number.parseFloat(totalHeat);
  const factorN = Number.parseFloat(lossFactor) || 7;
  const ready = Number.isFinite(totalN) && totalN > 0;
  let result = "";
  let level;
  let pct = 0;
  if (ready) {
    const val = totalN * (factorN / 100);
    result = val.toFixed(1);
    pct = factorN;
    if (pct < 5) level = "excellent";
    else if (pct <= 7) level = "good";
    else if (pct <= 10) level = "average";
    else level = "poor";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "kiln_mini.radiation_loss.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold", children: "3" }),
        "Radiation & Convection Loss"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Estimate shell radiation and convection losses" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "rl-total", children: "Total Heat Input (kcal/kg clinker)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "rl-total",
              type: "number",
              min: "0",
              placeholder: "e.g. 800",
              value: totalHeat,
              onChange: (e) => setTotalHeat(e.target.value),
              "data-ocid": "kiln_mini.radiation_loss.total_heat.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "rl-factor", children: "Radiation Loss Factor (%)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "rl-factor",
              type: "number",
              min: "0",
              max: "30",
              step: "0.1",
              placeholder: "default 7",
              value: lossFactor,
              onChange: (e) => setLossFactor(e.target.value),
              "data-ocid": "kiln_mini.radiation_loss.factor.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Typical range: 5–10% of total heat input" })
        ] })
      ] }),
      ready ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        ResultBlock,
        {
          label: "Radiation & Convection Loss",
          value: result,
          unit: "kcal/kg clinker",
          formula: "Total Heat Input × (Loss Factor / 100)",
          level
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyResult, { hint: "Enter Total Heat Input to calculate" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground space-y-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground/70", children: "Benchmarks (loss factor):" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-emerald-600 dark:text-emerald-400", children: "<5%" }),
          " ",
          "Excellent ·",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 dark:text-green-400", children: "5–7%" }),
          " ",
          "Good ·",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-yellow-600 dark:text-yellow-400", children: "7–10%" }),
          " ",
          "Average · ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: ">10%" }),
          " Poor"
        ] })
      ] })
    ] })
  ] });
}
function ThermalEfficiencyCalc() {
  const [usefulHeat, setUsefulHeat] = reactExports.useState("420");
  const [totalHeat, setTotalHeat] = reactExports.useState("");
  const usefulN = Number.parseFloat(usefulHeat) || 420;
  const totalN = Number.parseFloat(totalHeat);
  const ready = Number.isFinite(totalN) && totalN > 0;
  let result = "";
  let level;
  if (ready) {
    const val = usefulN / totalN * 100;
    result = val.toFixed(1);
    if (val >= 55) level = "excellent";
    else if (val >= 45) level = "good";
    else level = "poor";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "kiln_mini.thermal_eff.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold", children: "4" }),
        "Thermal Efficiency"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Measure how effectively heat is used for clinker formation" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "te-useful", children: "Useful Heat for Clinker (kcal/kg)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "te-useful",
              type: "number",
              min: "0",
              placeholder: "default 420 (theoretical standard)",
              value: usefulHeat,
              onChange: (e) => setUsefulHeat(e.target.value),
              "data-ocid": "kiln_mini.thermal_eff.useful_heat.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Standard theoretical value: 420 kcal/kg" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "te-total", children: "Total Heat Input (kcal/kg clinker)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "te-total",
              type: "number",
              min: "0",
              placeholder: "e.g. 800",
              value: totalHeat,
              onChange: (e) => setTotalHeat(e.target.value),
              "data-ocid": "kiln_mini.thermal_eff.total_heat.input"
            }
          )
        ] })
      ] }),
      ready ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        ResultBlock,
        {
          label: "Thermal Efficiency",
          value: result,
          unit: "%",
          formula: "(Useful Heat / Total Heat Input) × 100",
          level
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyResult, { hint: "Enter Total Heat Input to calculate efficiency" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground space-y-0.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground/70", children: "Benchmarks:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-emerald-600 dark:text-emerald-400", children: "≥55%" }),
          " ",
          "Excellent ·",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-green-600 dark:text-green-400", children: "45–55%" }),
          " ",
          "Good · ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "<45%" }),
          " Poor"
        ] })
      ] })
    ] })
  ] });
}
function KilnThermalCalculator() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/tools",
          className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-5",
          "data-ocid": "kiln_thermal.back_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
            " Back to Tools"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Kiln" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold font-display text-foreground", children: "Kiln Thermal Calculator" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-2xl mt-2", children: "Select a specific calculation below. Each mini-calculator is self-contained — enter only the values you have and get an instant result with performance benchmarks." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
        "data-ocid": "kiln_thermal.calculators_grid",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TotalHeatInputCalc, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ExhaustGasHeatLossCalc, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RadiationLossCalc, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ThermalEfficiencyCalc, {})
        ]
      }
    ) })
  ] });
}
export {
  KilnThermalCalculator as default
};
