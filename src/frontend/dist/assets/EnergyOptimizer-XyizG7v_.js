import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, r as reactExports } from "./index-CfJShtyR.js";
import { B as Badge } from "./badge-Dzkh34nX.js";
import { B as Button } from "./button-BAbB-VqF.js";
import { C as Card, a as CardHeader, c as CardTitle, b as CardContent } from "./card-C8gl13dV.js";
import { A as ArrowLeft, L as Label, I as Input } from "./label-BZ2b2ql_.js";
import { Z as Zap } from "./zap-D7gzATyO.js";
import { T as TrendingUp } from "./trending-up-CU5Yy-CT.js";
import "./index-Dy4WRN1w.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
const levelStyles = {
  best: "bg-green-600/15 text-green-700 dark:text-green-400 border-green-600/30",
  good: "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/30",
  average: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30",
  poor: "bg-destructive/15 text-destructive border-destructive/30"
};
const levelLabels = {
  best: "Best Practice",
  good: "Good",
  average: "Average",
  poor: "Poor"
};
function getSHCLevel(shc) {
  if (shc < 700) return "best";
  if (shc <= 800) return "good";
  if (shc <= 900) return "average";
  return "poor";
}
function getElecLevel(elec) {
  if (elec < 90) return "best";
  if (elec <= 100) return "good";
  if (elec <= 110) return "average";
  return "poor";
}
function getOEELevel(oee) {
  if (oee > 85) return "best";
  if (oee >= 70) return "average";
  return "poor";
}
function FormulaTag({ formula }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground bg-muted/60 rounded px-1.5 py-0.5 leading-snug", children: formula });
}
function ResultRow({ label, value, unit, formula, badge }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-2.5 border-b border-border last:border-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { formula }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-base font-mono font-bold text-foreground", children: [
        value,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal text-muted-foreground ml-1", children: unit })
      ] }),
      badge && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: levelStyles[badge.level], children: levelLabels[badge.level] })
    ] })
  ] }) });
}
function BenchmarkGrid({ items }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "grid gap-2 mt-2",
      style: { gridTemplateColumns: `repeat(${items.length}, 1fr)` },
      children: items.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `rounded p-2 text-center text-[10px] border ${levelStyles[b.level]}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: b.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: b.range })
          ]
        },
        b.label
      ))
    }
  );
}
function SHCCalculator() {
  const [fuelEnergy, setFuelEnergy] = reactExports.useState("1560000");
  const [clinker, setClinker] = reactExports.useState("2");
  const results = reactExports.useMemo(() => {
    const fe = Number.parseFloat(fuelEnergy);
    const cl = Number.parseFloat(clinker);
    if (!Number.isFinite(fe) || !Number.isFinite(cl) || cl === 0) return null;
    const shc = fe / cl / 1e3;
    const co2 = shc * 247e-7 * 1e3;
    const dailyThermal = shc * cl * 24 * 1e3 / 1e6;
    const eil = shc / 750 * 100;
    return {
      shc: shc.toFixed(1),
      shcRaw: shc,
      co2: co2.toFixed(2),
      dailyThermal: dailyThermal.toFixed(1),
      eil: eil.toFixed(1),
      eilRaw: eil,
      level: getSHCLevel(shc)
    };
  }, [fuelEnergy, clinker]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "shc_calc.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 flex-row items-start justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Specific Heat Consumption (SHC)" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Calculate thermal energy used per kg of clinker produced" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "sm",
          className: "shrink-0 ml-2",
          onClick: () => {
            setFuelEnergy("1560000");
            setClinker("2");
          },
          "data-ocid": "shc_calc.reset_button",
          children: "Reset"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "shc_fuel_energy", children: "Total Fuel Energy (kcal/h)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "shc_fuel_energy",
              type: "number",
              min: "0",
              value: fuelEnergy,
              onChange: (e) => setFuelEnergy(e.target.value),
              "data-ocid": "shc_calc.fuel_energy.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "= Fuel (kg/h) × Calorific Value (kcal/kg)" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "shc_clinker", children: "Clinker Production (t/h)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "shc_clinker",
              type: "number",
              min: "0",
              value: clinker,
              onChange: (e) => setClinker(e.target.value),
              "data-ocid": "shc_calc.clinker.input"
            }
          )
        ] })
      ] }),
      !results ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "py-8 text-center text-sm text-muted-foreground",
          "data-ocid": "shc_calc.empty_state",
          children: "Enter fuel energy and clinker production to calculate"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Specific Heat Consumption",
            value: results.shc,
            unit: "kcal/kg clinker",
            formula: "SHC = Fuel Energy (kcal/h) ÷ Clinker (t/h) ÷ 1000",
            badge: { level: results.level }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "CO₂ from Fuel",
            value: results.co2,
            unit: "kg CO₂/t clinker",
            formula: "CO₂ = SHC × 0.0000247 × 1000  (coal approx.)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Daily Thermal Energy",
            value: results.dailyThermal,
            unit: "Gcal/day",
            formula: "= SHC × Clinker (t/h) × 24 × 1000 ÷ 1,000,000"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Energy Intensity Index" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 flex items-center gap-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { formula: "EII = SHC ÷ 750 × 100  (750 = industry benchmark)" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-1", children: "< 100 = better than benchmark  |  > 100 = worse" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
            results.eilRaw > 100 ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-destructive" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "h-4 w-4 text-green-600 dark:text-green-400" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-2xl font-bold font-mono ${results.eilRaw > 100 ? "text-destructive" : "text-green-600 dark:text-green-400"}`,
                children: results.eil
              }
            )
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1", children: "SHC Benchmarks (kcal/kg clinker)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            BenchmarkGrid,
            {
              items: [
                { label: "Excellent", range: "< 700", level: "best" },
                { label: "Good", range: "700–800", level: "good" },
                { label: "Average", range: "800–900", level: "average" },
                { label: "Poor", range: "> 900", level: "poor" }
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function ElecCostCalculator() {
  const [totalPower, setTotalPower] = reactExports.useState("250");
  const [cementOutput, setCementOutput] = reactExports.useState("2.2");
  const [fuelCostGcal, setFuelCostGcal] = reactExports.useState("3.5");
  const [elecTariff, setElecTariff] = reactExports.useState("0.085");
  const [shcInput, setShcInput] = reactExports.useState("780");
  const results = reactExports.useMemo(() => {
    const pw = Number.parseFloat(totalPower);
    const co = Number.parseFloat(cementOutput);
    const fc = Number.parseFloat(fuelCostGcal);
    const et = Number.parseFloat(elecTariff);
    const shc = Number.parseFloat(shcInput);
    if (!Number.isFinite(pw) || !Number.isFinite(co) || co === 0) return null;
    const specElec = pw / co;
    const fuelCostPerTon = Number.isFinite(shc) && Number.isFinite(fc) ? shc / 1e6 * fc * 1e3 : null;
    const elecCostPerTon = Number.isFinite(et) ? specElec * et : null;
    const totalCostPerTon = fuelCostPerTon !== null && elecCostPerTon !== null ? fuelCostPerTon + elecCostPerTon : null;
    return {
      specElec: specElec.toFixed(1),
      specElecRaw: specElec,
      fuelCostPerTon: (fuelCostPerTon == null ? void 0 : fuelCostPerTon.toFixed(3)) ?? "—",
      elecCostPerTon: (elecCostPerTon == null ? void 0 : elecCostPerTon.toFixed(3)) ?? "—",
      totalCostPerTon: (totalCostPerTon == null ? void 0 : totalCostPerTon.toFixed(3)) ?? "—",
      level: getElecLevel(specElec)
    };
  }, [totalPower, cementOutput, fuelCostGcal, elecTariff, shcInput]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "elec_cost_calc.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 flex-row items-start justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Electrical Energy & Cost Analysis" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Calculate energy costs per ton of cement" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "sm",
          className: "shrink-0 ml-2",
          onClick: () => {
            setTotalPower("250");
            setCementOutput("2.2");
            setFuelCostGcal("3.5");
            setElecTariff("0.085");
            setShcInput("780");
          },
          "data-ocid": "elec_cost_calc.reset_button",
          children: "Reset"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ec_total_power", children: "Total Power Consumed (kWh/h)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ec_total_power",
              type: "number",
              min: "0",
              value: totalPower,
              onChange: (e) => setTotalPower(e.target.value),
              "data-ocid": "elec_cost_calc.total_power.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ec_cement_output", children: "Cement Output (t/h)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ec_cement_output",
              type: "number",
              min: "0",
              value: cementOutput,
              onChange: (e) => setCementOutput(e.target.value),
              "data-ocid": "elec_cost_calc.cement_output.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ec_fuel_cost", children: "Fuel Cost ($/Gcal)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ec_fuel_cost",
              type: "number",
              min: "0",
              step: "0.01",
              value: fuelCostGcal,
              onChange: (e) => setFuelCostGcal(e.target.value),
              "data-ocid": "elec_cost_calc.fuel_cost.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Cost per Giga-calorie of fuel" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ec_elec_tariff", children: "Electricity Tariff ($/kWh)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ec_elec_tariff",
              type: "number",
              min: "0",
              step: "0.001",
              value: elecTariff,
              onChange: (e) => setElecTariff(e.target.value),
              "data-ocid": "elec_cost_calc.elec_tariff.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "ec_shc_input", children: [
            "SHC (kcal/kg) —",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-normal text-muted-foreground", children: "from SHC Calculator above" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ec_shc_input",
              type: "number",
              min: "0",
              value: shcInput,
              onChange: (e) => setShcInput(e.target.value),
              "data-ocid": "elec_cost_calc.shc.input"
            }
          )
        ] })
      ] }),
      !results ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "py-8 text-center text-sm text-muted-foreground",
          "data-ocid": "elec_cost_calc.empty_state",
          children: "Enter power and cement output to calculate"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Specific Electrical Energy",
            value: results.specElec,
            unit: "kWh/t cement",
            formula: "Spec. Elec. = Total Power (kWh/h) ÷ Cement Output (t/h)",
            badge: { level: results.level }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Fuel Cost per Ton",
            value: results.fuelCostPerTon,
            unit: "$/t",
            formula: "Fuel Cost/t = (SHC ÷ 1,000,000) × Fuel Cost ($/Gcal) × 1000"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Electrical Cost per Ton",
            value: results.elecCostPerTon,
            unit: "$/t",
            formula: "Elec. Cost/t = Spec. Elec. (kWh/t) × Tariff ($/kWh)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 rounded-lg bg-muted/30 border border-border overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "🔥 Fuel Energy Cost" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-semibold text-foreground text-sm", children: [
              "$",
              results.fuelCostPerTon,
              " / t"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "⚡ Electrical Energy Cost" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-semibold text-foreground text-sm", children: [
              "$",
              results.elecCostPerTon,
              " / t"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-3 py-2.5 bg-primary/10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Total Energy Cost" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono font-bold text-primary text-lg", children: [
              "$",
              results.totalCostPerTon,
              " / t"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1", children: "Specific Electrical Benchmarks (kWh/t cement)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            BenchmarkGrid,
            {
              items: [
                { label: "Excellent", range: "< 90", level: "best" },
                { label: "Good", range: "90–100", level: "good" },
                { label: "Average", range: "100–110", level: "average" },
                { label: "Poor", range: "> 110", level: "poor" }
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function OEECalculator() {
  const [availability, setAvailability] = reactExports.useState("90");
  const [performance, setPerformance] = reactExports.useState("85");
  const [quality, setQuality] = reactExports.useState("98");
  const [actualSHC, setActualSHC] = reactExports.useState("780");
  const [benchSHC, setBenchSHC] = reactExports.useState("750");
  const results = reactExports.useMemo(() => {
    const av = Number.parseFloat(availability);
    const pf = Number.parseFloat(performance);
    const ql = Number.parseFloat(quality);
    const shc = Number.parseFloat(actualSHC);
    const bench = Number.parseFloat(benchSHC);
    if (!Number.isFinite(av) || !Number.isFinite(pf) || !Number.isFinite(ql))
      return null;
    const oee = av * pf * ql / 1e4;
    const eil = Number.isFinite(shc) && Number.isFinite(bench) && bench !== 0 ? shc / bench * 100 : null;
    return {
      oee: oee.toFixed(1),
      oeeRaw: oee,
      eil: (eil == null ? void 0 : eil.toFixed(1)) ?? "—",
      eilRaw: eil,
      oeeLevel: getOEELevel(oee)
    };
  }, [availability, performance, quality, actualSHC, benchSHC]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "oee_calc.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 flex-row items-start justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "OEE & Performance Benchmarking" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Measure overall plant effectiveness and compare to industry benchmarks" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "sm",
          className: "shrink-0 ml-2",
          onClick: () => {
            setAvailability("90");
            setPerformance("85");
            setQuality("98");
            setActualSHC("780");
            setBenchSHC("750");
          },
          "data-ocid": "oee_calc.reset_button",
          children: "Reset"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "oee_availability", children: "Availability (%)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "oee_availability",
              type: "number",
              min: "0",
              max: "100",
              value: availability,
              onChange: (e) => setAvailability(e.target.value),
              "data-ocid": "oee_calc.availability.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "oee_performance", children: "Performance (%)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "oee_performance",
              type: "number",
              min: "0",
              max: "100",
              value: performance,
              onChange: (e) => setPerformance(e.target.value),
              "data-ocid": "oee_calc.performance.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "oee_quality", children: "Quality (%)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "oee_quality",
              type: "number",
              min: "0",
              max: "100",
              value: quality,
              onChange: (e) => setQuality(e.target.value),
              "data-ocid": "oee_calc.quality.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "oee_actual_shc", children: [
            "Actual SHC (kcal/kg) —",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-normal text-muted-foreground text-xs", children: "from SHC Calculator" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "oee_actual_shc",
              type: "number",
              min: "0",
              value: actualSHC,
              onChange: (e) => setActualSHC(e.target.value),
              "data-ocid": "oee_calc.actual_shc.input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "oee_bench_shc", children: "Benchmark SHC (kcal/kg)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "oee_bench_shc",
              type: "number",
              min: "0",
              value: benchSHC,
              onChange: (e) => setBenchSHC(e.target.value),
              "data-ocid": "oee_calc.benchmark_shc.input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: "Industry average ≈ 750 | Best practice < 700" })
        ] })
      ] }),
      !results ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "py-8 text-center text-sm text-muted-foreground",
          "data-ocid": "oee_calc.empty_state",
          children: "Enter availability, performance, and quality values to calculate"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Overall Equipment Effectiveness (OEE)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { formula: "OEE = Availability × Performance × Quality ÷ 10,000" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-3xl font-bold font-mono text-foreground", children: [
                results.oee,
                "%"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: levelStyles[results.oeeLevel], children: levelLabels[results.oeeLevel] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-4 rounded-full bg-muted overflow-hidden", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `absolute left-0 top-0 h-full rounded-full transition-all duration-500 ${results.oeeRaw > 85 ? "bg-green-500" : results.oeeRaw >= 70 ? "bg-yellow-500" : "bg-destructive"}`,
                style: { width: `${Math.min(results.oeeRaw, 100)}%` }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute top-0 h-full w-px bg-foreground/40",
                style: { left: "85%" }
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[9px] text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "0%" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "85% (excellent threshold)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "100%" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Energy Intensity Index (EII)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { formula: "EII = Actual SHC ÷ Benchmark SHC × 100" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mt-1", children: "< 100 = better than benchmark  |  > 100 = worse" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
              results.eilRaw !== null && results.eilRaw > 100 ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-destructive" }) : results.eilRaw !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "h-4 w-4 text-green-600 dark:text-green-400" }) : null,
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-3xl font-bold font-mono ${results.eilRaw === null ? "text-muted-foreground" : results.eilRaw > 100 ? "text-destructive" : "text-green-600 dark:text-green-400"}`,
                  children: results.eil
                }
              )
            ] })
          ] }),
          results.eilRaw !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-4 rounded-full bg-muted overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `absolute left-0 top-0 h-full rounded-full transition-all duration-500 ${results.eilRaw > 100 ? "bg-destructive" : "bg-green-500"}`,
                  style: {
                    width: `${Math.min(results.eilRaw, 150) / 1.5}%`
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute top-0 h-full w-px bg-foreground/40",
                  style: { left: "66.67%" }
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[9px] text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "100 (benchmark)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "150" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold text-muted-foreground uppercase tracking-wide mb-1", children: "OEE Benchmarks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            BenchmarkGrid,
            {
              items: [
                { label: "Excellent", range: "> 85%", level: "best" },
                { label: "Average", range: "70–85%", level: "average" },
                { label: "Poor", range: "< 70%", level: "poor" }
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function EnergyOptimizer() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/tools",
          className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-5",
          "data-ocid": "energy_optimizer.back_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
            " Back to Tools"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Energy" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold font-display text-foreground", children: "Energy Optimizer" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-2xl mt-2", children: "Select a specific calculation below. Each calculator is independent — enter only the inputs you have, and get instant results with industry benchmarks." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SHCCalculator, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ElecCostCalculator, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(OEECalculator, {})
    ] })
  ] });
}
export {
  EnergyOptimizer as default
};
