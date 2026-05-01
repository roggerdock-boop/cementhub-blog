import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, r as reactExports } from "./index-CfJShtyR.js";
import { B as Badge } from "./badge-Dzkh34nX.js";
import { B as Button } from "./button-BAbB-VqF.js";
import { C as Card, a as CardHeader, c as CardTitle, b as CardContent } from "./card-C8gl13dV.js";
import { A as ArrowLeft, L as Label, I as Input } from "./label-BZ2b2ql_.js";
import { A as Activity } from "./activity-BHFlcuVZ.js";
import "./index-Dy4WRN1w.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2Z",
      key: "1ir223"
    }
  ],
  ["path", { d: "m5 22 14-4", key: "1brv4h" }],
  ["path", { d: "m5 18 14 4", key: "lgyyje" }]
];
const FlameKindling = createLucideIcon("flame-kindling", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode);
function FormulaTag({ formula }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-mono bg-muted/60 border border-border rounded px-2 py-1 text-muted-foreground mt-1 leading-snug", children: formula });
}
function ResultRow({
  label,
  value,
  formula,
  green
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border last:border-0 pb-3 last:pb-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-0.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground leading-snug", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          className: `text-sm font-mono font-semibold shrink-0 ${green ? "text-green-600 dark:text-green-400" : "text-foreground"}`,
          children: value
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { formula })
  ] });
}
function CompliancePassFail({ pass }) {
  return pass ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30 shrink-0", children: "PASS" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-destructive/15 text-destructive border-destructive/30 shrink-0", children: "FAIL" });
}
const CO2_FUEL_FACTORS = {
  coal: 0.341,
  gas: 0.202,
  petcoke: 0.347,
  oil: 0.279
};
const CO2_FUEL_LABELS = {
  coal: "Coal — 0.341 kg CO₂/kcal",
  gas: "Natural Gas — 0.202 kg CO₂/kcal",
  petcoke: "Petcoke — 0.347 kg CO₂/kcal",
  oil: "Heavy Oil — 0.279 kg CO₂/kcal"
};
const defaultCO2 = {
  clinkerProduction: "2000",
  caco3Content: "78",
  fuelConsumption: "120",
  fuelType: "coal",
  afrSubstitutionRate: "0"
};
function CO2Calculator() {
  const [inp, setInp] = reactExports.useState(defaultCO2);
  const set = (key) => (e) => setInp((p) => ({ ...p, [key]: e.target.value }));
  const r = reactExports.useMemo(() => {
    const clinker = Number.parseFloat(inp.clinkerProduction);
    const caco3 = Number.parseFloat(inp.caco3Content);
    const fuel = Number.parseFloat(inp.fuelConsumption);
    const afr = Number.parseFloat(inp.afrSubstitutionRate) || 0;
    const factor = CO2_FUEL_FACTORS[inp.fuelType] ?? 0.341;
    if (!Number.isFinite(clinker) || !Number.isFinite(fuel) || !Number.isFinite(caco3))
      return null;
    if (clinker <= 0 || fuel <= 0) return null;
    const processCO2 = caco3 * 0.44 * 10;
    const fuelCO2 = fuel * factor;
    const totalCO2 = processCO2 + fuelCO2;
    const co2SavedAFR = afr / 100 * fuelCO2;
    const netCO2 = totalCO2 - co2SavedAFR;
    const dailyCO2 = clinker * netCO2 / 1e3;
    let netBenchmark;
    if (netCO2 < 750) netBenchmark = "excellent";
    else if (netCO2 <= 830) netBenchmark = "average";
    else netBenchmark = "poor";
    return {
      processCO2: processCO2.toFixed(1),
      fuelCO2: fuelCO2.toFixed(1),
      totalCO2: totalCO2.toFixed(1),
      co2SavedAFR: co2SavedAFR.toFixed(1),
      netCO2: netCO2.toFixed(1),
      netCO2Num: netCO2,
      dailyCO2: dailyCO2.toFixed(0),
      netBenchmark
    };
  }, [inp]);
  const benchmarkBadge = r ? r.netBenchmark === "excellent" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30", children: "Excellent <750" }) : r.netBenchmark === "average" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30", children: "Average 750–830" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-destructive/15 text-destructive border-destructive/30", children: "Poor >830" }) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "co2_calc.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-4 w-4 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-lg font-semibold", children: "CO₂ Emissions Calculator" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Calculate total CO₂ from process reactions and fuel combustion" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Inputs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => setInp(defaultCO2),
              "data-ocid": "co2_calc.reset_button",
              children: "Reset"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "co2-clinker", children: "Clinker Production (t/day)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "co2-clinker",
                type: "number",
                min: "0",
                value: inp.clinkerProduction,
                onChange: set("clinkerProduction"),
                "data-ocid": "co2_calc.clinker.input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "co2-caco3", children: "CaCO₃ Content of Raw Meal (%)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "co2-caco3",
                type: "number",
                min: "0",
                max: "100",
                value: inp.caco3Content,
                onChange: set("caco3Content"),
                "data-ocid": "co2_calc.caco3.input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Default: 78%" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "co2-fueltype", children: "Fuel Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                id: "co2-fueltype",
                value: inp.fuelType,
                onChange: set("fuelType"),
                "data-ocid": "co2_calc.fuel_type.select",
                className: "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                children: Object.keys(CO2_FUEL_LABELS).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: k, children: CO2_FUEL_LABELS[k] }, k))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "co2-fuelcons", children: "Fuel Consumption (kg/t clinker)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "co2-fuelcons",
                type: "number",
                min: "0",
                value: inp.fuelConsumption,
                onChange: set("fuelConsumption"),
                "data-ocid": "co2_calc.fuel_consumption.input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "co2-afr", children: "AFR Substitution Rate (%) — leave 0 if no AFR" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "co2-afr",
              type: "number",
              min: "0",
              max: "100",
              value: inp.afrSubstitutionRate,
              onChange: set("afrSubstitutionRate"),
              "data-ocid": "co2_calc.afr_rate.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3", children: "Results" }),
        !r ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "py-12 flex flex-col items-center gap-2 text-center",
            "data-ocid": "co2_calc.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-9 w-9 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter valid production data" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2 p-3 bg-muted/40 rounded-lg border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Net CO₂ Emission" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-bold font-mono text-foreground", children: r.netCO2 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground mb-1", children: "kg/t clinker" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-0.5", children: "EU ETS average ~812 kg/t" })
            ] }),
            benchmarkBadge
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "Process CO₂ (decarbonation)",
                value: `${r.processCO2} kg/t`,
                formula: "CaCO₃ Content (%) × 0.44 × 10"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "Fuel CO₂",
                value: `${r.fuelCO2} kg/t`,
                formula: "Fuel Consumption (kg/t) × CO₂ Factor (kg CO₂/kcal)"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "Total CO₂",
                value: `${r.totalCO2} kg/t`,
                formula: "Process CO₂ + Fuel CO₂"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "CO₂ Saved via AFR",
                value: `−${r.co2SavedAFR} kg/t`,
                formula: "AFR Rate (%) × Fuel CO₂ / 100",
                green: Number(r.co2SavedAFR) > 0
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "Daily CO₂ Emissions",
                value: `${Number(r.dailyCO2).toLocaleString()} t CO₂/day`,
                formula: "Clinker Production (t/day) × Net CO₂ / 1000"
              }
            )
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
const BAT_LIMITS = { nox: 500, so2: 50, dust: 10 };
const defaultStack = {
  flueGasVolume: "1500",
  noxMeasured: "180",
  so2Measured: "35",
  dustEmission: "8"
};
function StackComplianceCalculator() {
  const [inp, setInp] = reactExports.useState(defaultStack);
  const set = (key) => (e) => setInp((p) => ({ ...p, [key]: e.target.value }));
  const r = reactExports.useMemo(() => {
    const fgv = Number.parseFloat(inp.flueGasVolume);
    const nox = Number.parseFloat(inp.noxMeasured);
    const so2 = Number.parseFloat(inp.so2Measured);
    const dust = Number.parseFloat(inp.dustEmission);
    if (!Number.isFinite(fgv) || !Number.isFinite(nox) || !Number.isFinite(so2) || !Number.isFinite(dust))
      return null;
    if (fgv <= 0) return null;
    const noxKgT = nox * fgv / 1e6;
    const so2KgT = so2 * fgv / 1e6;
    const dustKgT = dust * fgv / 1e6;
    const noxPass = nox <= BAT_LIMITS.nox;
    const so2Pass = so2 <= BAT_LIMITS.so2;
    const dustPass = dust <= BAT_LIMITS.dust;
    const allPass = noxPass && so2Pass && dustPass;
    return {
      nox,
      so2,
      dust,
      noxKgT: noxKgT.toFixed(3),
      so2KgT: so2KgT.toFixed(3),
      dustKgT: dustKgT.toFixed(3),
      noxPass,
      so2Pass,
      dustPass,
      allPass
    };
  }, [inp]);
  const pollutants = [
    {
      key: "nox",
      label: "NOx",
      measured: (r == null ? void 0 : r.nox) ?? 0,
      limit: BAT_LIMITS.nox,
      kgT: (r == null ? void 0 : r.noxKgT) ?? "—",
      pass: (r == null ? void 0 : r.noxPass) ?? false,
      inputKey: "noxMeasured",
      ocid: "stack.nox.input"
    },
    {
      key: "so2",
      label: "SO₂",
      measured: (r == null ? void 0 : r.so2) ?? 0,
      limit: BAT_LIMITS.so2,
      kgT: (r == null ? void 0 : r.so2KgT) ?? "—",
      pass: (r == null ? void 0 : r.so2Pass) ?? false,
      inputKey: "so2Measured",
      ocid: "stack.so2.input"
    },
    {
      key: "dust",
      label: "Dust",
      measured: (r == null ? void 0 : r.dust) ?? 0,
      limit: BAT_LIMITS.dust,
      kgT: (r == null ? void 0 : r.dustKgT) ?? "—",
      pass: (r == null ? void 0 : r.dustPass) ?? false,
      inputKey: "dustEmission",
      ocid: "stack.dust.input"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "stack.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-md bg-accent/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { className: "h-4 w-4 text-accent-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-lg font-semibold", children: "Stack Emissions Compliance" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Check NOx, SO₂, and dust emissions against EU BAT regulatory limits" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Inputs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => setInp(defaultStack),
              "data-ocid": "stack.reset_button",
              children: "Reset"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "stack-fgv", children: "Flue Gas Volume (Nm³/t clinker)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "stack-fgv",
              type: "number",
              min: "0",
              value: inp.flueGasVolume,
              onChange: set("flueGasVolume"),
              "data-ocid": "stack.flue_gas.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Default: 1,500 Nm³/t clinker" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3", children: "Stack Measurements (mg/Nm³)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: pollutants.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: `stack-${p.key}`, children: [
              p.label,
              " Measured (mg/Nm³)"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: `stack-${p.key}`,
                type: "number",
                min: "0",
                value: inp[p.inputKey],
                onChange: set(p.inputKey),
                "data-ocid": p.ocid
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
              "EU BAT limit: <",
              p.limit,
              " mg/Nm³"
            ] })
          ] }, p.key)) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3", children: "Compliance Results" }),
        !r ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "py-12 flex flex-col items-center gap-2 text-center",
            "data-ocid": "stack.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { className: "h-9 w-9 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Enter stack measurement data" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          pollutants.map((p) => {
            const pct = p.measured / p.limit * 100;
            const barColor = pct <= 70 ? "bg-green-500" : pct <= 100 ? "bg-yellow-500" : "bg-destructive";
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: p.label }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-mono text-foreground", children: [
                    p.measured,
                    " mg/Nm³"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CompliancePassFail, { pass: p.pass })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 bg-muted rounded-full overflow-hidden border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `h-full rounded-full transition-all duration-500 ${barColor}`,
                  style: { width: `${Math.min(100, pct)}%` }
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  p.kgT,
                  " kg/t clinker"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "BAT: ",
                  p.limit,
                  " mg/Nm³"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FormulaTag,
                {
                  formula: `${p.label} (kg/t clinker) = Measured (mg/Nm³) × Flue Gas Volume (Nm³/t) / 1,000,000`
                }
              )
            ] }, p.key);
          }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `mt-4 p-3 rounded-lg border text-sm font-semibold text-center ${r.allPass ? "bg-green-500/10 border-green-500/30 text-green-700 dark:text-green-400" : "bg-destructive/10 border-destructive/30 text-destructive"}`,
              "data-ocid": "stack.compliance_summary",
              children: r.allPass ? "✓ All pollutants within EU BAT limits" : "✗ One or more pollutants exceed EU BAT limits"
            }
          )
        ] })
      ] })
    ] }) })
  ] });
}
const AFR_CO2_FACTORS = {
  coal: 0.341,
  petcoke: 0.347,
  oil: 0.279
};
const AFR_FUEL_LABELS = {
  coal: "Coal — 0.341 t CO₂/t fuel",
  petcoke: "Petcoke — 0.347 t CO₂/t fuel",
  oil: "Heavy Oil — 0.279 t CO₂/t fuel"
};
const defaultAFR = {
  afrFeedRate: "5",
  afrNCV: "3500",
  totalHeatRequired: "50000000",
  currentFossilFuel: "8.5",
  fossilFuelType: "coal",
  fossilFuelCV: "6000"
};
function AFRSubstitutionCalculator() {
  const [inp, setInp] = reactExports.useState(defaultAFR);
  const set = (key) => (e) => setInp((p) => ({ ...p, [key]: e.target.value }));
  const r = reactExports.useMemo(() => {
    const afrFeedRate = Number.parseFloat(inp.afrFeedRate);
    const afrNCV = Number.parseFloat(inp.afrNCV);
    const totalHeatReq = Number.parseFloat(inp.totalHeatRequired);
    const currentFossil = Number.parseFloat(inp.currentFossilFuel);
    const fossilCV = Number.parseFloat(inp.fossilFuelCV);
    const co2Factor = AFR_CO2_FACTORS[inp.fossilFuelType] ?? 0.341;
    if (!Number.isFinite(afrFeedRate) || !Number.isFinite(afrNCV) || !Number.isFinite(totalHeatReq) || !Number.isFinite(currentFossil) || !Number.isFinite(fossilCV))
      return null;
    if (afrFeedRate <= 0 || afrNCV <= 0 || totalHeatReq <= 0 || fossilCV <= 0)
      return null;
    const afrHeatInput = afrFeedRate * afrNCV * 1e3;
    const tsr = afrHeatInput / totalHeatReq * 100;
    const remainingFossil = (totalHeatReq - afrHeatInput) / fossilCV / 1e3;
    const fossilSaved = currentFossil - remainingFossil;
    const co2ReductionHour = fossilSaved * co2Factor;
    const co2ReductionYear = co2ReductionHour * 8760;
    const afrMassRate = afrFeedRate / (afrFeedRate + Math.max(0, remainingFossil)) * 100;
    let tsrZone;
    if (tsr < 10) tsrZone = "low";
    else if (tsr <= 25) tsrZone = "moderate";
    else tsrZone = "advanced";
    return {
      afrHeatInput: afrHeatInput.toFixed(0),
      tsr: tsr.toFixed(2),
      tsrNum: tsr,
      tsrZone,
      remainingFossil: remainingFossil.toFixed(3),
      fossilSaved: fossilSaved.toFixed(3),
      fossilSavedNum: fossilSaved,
      co2ReductionHour: co2ReductionHour.toFixed(3),
      co2ReductionHourNum: co2ReductionHour,
      co2ReductionYear: co2ReductionYear.toFixed(0),
      co2ReductionYearNum: co2ReductionYear,
      afrMassRate: afrMassRate.toFixed(2),
      co2Factor
    };
  }, [inp]);
  const tsrBarColor = !r ? "bg-muted" : r.tsrZone === "advanced" ? "bg-green-500" : r.tsrZone === "moderate" ? "bg-yellow-500" : "bg-destructive";
  const tsrBadge = r ? r.tsrZone === "advanced" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30", children: "Advanced >25%" }) : r.tsrZone === "moderate" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30", children: "Moderate 10–25%" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-destructive/15 text-destructive border-destructive/30", children: "Low <10%" }) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "afr_calc.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-md bg-green-500/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FlameKindling, { className: "h-4 w-4 text-green-700 dark:text-green-400" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-lg font-semibold", children: "AFR Substitution Rate Calculator" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Calculate thermal substitution, fossil fuel savings, and CO₂ reduction from alternative fuels" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Inputs" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => setInp(defaultAFR),
              "data-ocid": "afr_calc.reset_button",
              children: "Reset"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-b border-border pb-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Alternative Fuel (AFR)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "afr-feedrate", children: "AFR Feed Rate (t/h)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "afr-feedrate",
                  type: "number",
                  min: "0",
                  step: "0.1",
                  value: inp.afrFeedRate,
                  onChange: set("afrFeedRate"),
                  "data-ocid": "afr_calc.feed_rate.input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "afr-ncv", children: "AFR Net Calorific Value (kcal/kg)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "afr-ncv",
                  type: "number",
                  min: "0",
                  value: inp.afrNCV,
                  onChange: set("afrNCV"),
                  "data-ocid": "afr_calc.ncv.input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Typical: 2,000–5,000 kcal/kg" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "afr-totalheat", children: "Total Heat Required by Kiln (kcal/h)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "afr-totalheat",
              type: "number",
              min: "0",
              value: inp.totalHeatRequired,
              onChange: set("totalHeatRequired"),
              "data-ocid": "afr_calc.total_heat.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "2,000 t/day kiln ≈ 50,000,000 kcal/h" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Fossil Fuel (Primary)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "afr-fueltype", children: "Fossil Fuel Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "select",
              {
                id: "afr-fueltype",
                value: inp.fossilFuelType,
                onChange: set("fossilFuelType"),
                "data-ocid": "afr_calc.fossil_type.select",
                className: "flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                children: Object.keys(AFR_FUEL_LABELS).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: k, children: AFR_FUEL_LABELS[k] }, k))
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "afr-fossilcv", children: "Fossil Fuel CV (kcal/kg)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "afr-fossilcv",
                  type: "number",
                  min: "0",
                  value: inp.fossilFuelCV,
                  onChange: set("fossilFuelCV"),
                  "data-ocid": "afr_calc.fossil_cv.input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Coal ≈ 6,000 | Petcoke ≈ 8,000" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "afr-currentfossil", children: "Current Fossil Feed (t/h)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "afr-currentfossil",
                  type: "number",
                  min: "0",
                  step: "0.1",
                  value: inp.currentFossilFuel,
                  onChange: set("currentFossilFuel"),
                  "data-ocid": "afr_calc.current_fossil.input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Actual usage before AFR" })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3", children: "Results" }),
        !r ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "py-12 flex flex-col items-center gap-2 text-center",
            "data-ocid": "afr_calc.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FlameKindling, { className: "h-9 w-9 text-muted-foreground/30" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Fill all inputs to compute AFR analysis" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "p-3 bg-muted/40 rounded-lg border border-border",
              "data-ocid": "afr_calc.tsr_hero",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Thermal Substitution Rate (TSR)" }),
                  tsrBadge
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-1.5 mb-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl font-bold font-mono text-primary", children: r.tsr }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground mb-1", children: "%" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded-full overflow-hidden border border-border mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `h-full rounded-full transition-all duration-700 ${tsrBarColor}`,
                    style: { width: `${Math.min(100, r.tsrNum)}%` },
                    "data-ocid": "afr_calc.tsr_bar"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[10px] text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Low <10%" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Moderate 10–25%" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Advanced >25%" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { formula: "TSR (%) = (AFR Heat Input / Total Heat Input) × 100" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "AFR Heat Input",
                value: `${Number(r.afrHeatInput).toLocaleString()} kcal/h`,
                formula: "AFR Feed Rate (t/h) × AFR NCV (kcal/kg) × 1,000"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "Remaining Fossil Fuel Required",
                value: `${r.remainingFossil} t/h`,
                formula: "(Total Heat − AFR Heat Input) / Fossil Fuel CV (kcal/kg) / 1,000"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "Fossil Fuel Saved",
                value: `${r.fossilSaved} t/h`,
                formula: "Current Fossil Fuel − Remaining Fossil Fuel",
                green: r.fossilSavedNum > 0
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "CO₂ Reduction (hourly)",
                value: `${r.co2ReductionHour} t CO₂/h`,
                formula: `Fossil Fuel Saved × CO₂ Factor (${r.co2Factor} t CO₂/t fuel)`,
                green: r.co2ReductionHourNum > 0
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "Annual CO₂ Reduction",
                value: `${Number(r.co2ReductionYear).toLocaleString()} t CO₂/year`,
                formula: "CO₂ Reduction (t/h) × 8,760 hours/year",
                green: r.co2ReductionYearNum > 0
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ResultRow,
              {
                label: "AFR Mass Substitution Rate",
                value: `${r.afrMassRate} %`,
                formula: "AFR Feed Rate / (AFR Feed Rate + Remaining Fossil Fuel) × 100"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 bg-muted/30 rounded-lg border border-border space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-2", children: "Industry Benchmarks" }),
            [
              {
                label: "Industry Average TSR",
                range: "10–25%",
                cls: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400"
              },
              {
                label: "Advanced Plant TSR",
                range: ">25%",
                cls: "bg-green-500/15 text-green-700 dark:text-green-400"
              },
              {
                label: "Practical limit (no major changes)",
                range: "30–40%",
                cls: "bg-muted text-muted-foreground"
              },
              {
                label: "Full substitution (possible)",
                range: "up to 60%",
                cls: "bg-primary/10 text-primary"
              }
            ].map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between text-xs",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: b.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-mono font-semibold px-2 py-0.5 rounded-full border ${b.cls}`,
                      children: b.range
                    }
                  )
                ]
              },
              b.label
            ))
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
function EmissionsTracker() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/tools",
          className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-5",
          "data-ocid": "emissions.back_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
            " Back to Tools"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "AFR & Emissions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold font-display text-foreground", children: "Emissions Tracker" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-2xl mt-2", children: "Select a specific calculation below" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10",
        "data-ocid": "emissions_tracker.page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CO2Calculator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StackComplianceCalculator, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AFRSubstitutionCalculator, {})
        ]
      }
    )
  ] });
}
export {
  EmissionsTracker as default
};
