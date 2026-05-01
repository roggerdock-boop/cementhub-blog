import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-CfJShtyR.js";
import { B as Badge } from "./badge-Dzkh34nX.js";
import { B as Button } from "./button-BAbB-VqF.js";
import { C as Card, a as CardHeader, c as CardTitle, b as CardContent } from "./card-C8gl13dV.js";
import { A as ArrowLeft, I as Input, L as Label } from "./label-BZ2b2ql_.js";
import { F as FlaskConical } from "./flask-conical-DlFcUmVc.js";
import { F as Factory } from "./factory-mgHrywKd.js";
import "./index-Dy4WRN1w.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode);
const defaultGeom = {
  diameter: "4.5",
  length: "75",
  burningZoneLength: "15"
};
const defaultLoading = {
  clinkerOutput: "3500",
  feedRate: "280",
  diameter: "4.5",
  length: "75"
};
const defaultThermal = {
  heatInput: "280000000",
  bzVolume: "",
  length: "75",
  diameter: "4.5",
  inclination: "3.5",
  rotationSpeed: "3.5"
};
const defaultMaterials = [
  {
    name: "Limestone",
    cao: "52.0",
    sio2: "3.5",
    al2o3: "1.2",
    fe2o3: "0.5",
    proportion: "80"
  },
  {
    name: "Clay",
    cao: "3.0",
    sio2: "55.0",
    al2o3: "18.0",
    fe2o3: "6.0",
    proportion: "14"
  },
  {
    name: "Iron Ore",
    cao: "1.0",
    sio2: "12.0",
    al2o3: "5.0",
    fe2o3: "65.0",
    proportion: "3"
  },
  {
    name: "Sand",
    cao: "0.5",
    sio2: "88.0",
    al2o3: "3.0",
    fe2o3: "1.0",
    proportion: "3"
  }
];
function getRating(value, low, high) {
  if (value >= low && value <= high) return "optimal";
  if (value >= low * 0.9 && value <= high * 1.1) return "near";
  return "out";
}
function RatingBadge({
  value,
  low,
  high
}) {
  const level = getRating(value, low, high);
  if (level === "optimal")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-green-500/15 text-green-700 dark:text-green-400 border-green-500/30", children: "Optimal" });
  if (level === "near")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-yellow-500/15 text-yellow-700 dark:text-yellow-400 border-yellow-500/30", children: "Near Range" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-destructive/15 text-destructive border-destructive/30", children: "Out of Range" });
}
function FormulaTag({ formula }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[10px] text-muted-foreground/80 bg-muted/60 rounded px-1.5 py-0.5 inline-block mt-0.5", children: formula });
}
function ResultRow({
  label,
  value,
  unit,
  formula,
  low,
  high,
  rangeLabel,
  ocid
}) {
  const numVal = Number.parseFloat(value);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-3 border-b border-border last:border-0", "data-ocid": ocid, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { formula }),
      rangeLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: [
        "Benchmark: ",
        rangeLabel
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-lg font-bold font-mono text-foreground whitespace-nowrap", children: [
        value,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-normal text-muted-foreground ml-1", children: unit })
      ] }),
      low !== void 0 && high !== void 0 && !Number.isNaN(numVal) && /* @__PURE__ */ jsxRuntimeExports.jsx(RatingBadge, { value: numVal, low, high })
    ] })
  ] }) });
}
function InputField({
  label,
  unit,
  value,
  onChange,
  placeholder,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", "data-ocid": `${ocid}.field`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-xs text-muted-foreground", children: [
      label,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground/60", children: [
        "(",
        unit,
        ")"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Input,
      {
        type: "number",
        step: "any",
        min: "0",
        value,
        onChange,
        placeholder,
        className: "h-9 text-sm",
        "data-ocid": `${ocid}.input`
      }
    )
  ] });
}
function SectionDivider({ label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 py-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-widest px-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" })
  ] });
}
function CardA({
  geom,
  setGeom
}) {
  const set = (k) => (e) => setGeom((p) => ({ ...p, [k]: e.target.value }));
  const results = reactExports.useMemo(() => {
    const D = Number.parseFloat(geom.diameter);
    const L = Number.parseFloat(geom.length);
    const bz = Number.parseFloat(geom.burningZoneLength);
    if (!Number.isFinite(D) || D <= 0) return null;
    if (!Number.isFinite(L) || L <= 0) return null;
    if (!Number.isFinite(bz) || bz <= 0) return null;
    const kilnVol = Math.PI / 4 * D * D * L;
    const bzVol = Math.PI / 4 * D * D * bz;
    return { kilnVol: kilnVol.toFixed(1), bzVol: bzVol.toFixed(1) };
  }, [geom]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "kiln_geometry.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-orange-500/15 text-orange-600 dark:text-orange-400 rounded px-1.5 py-0.5", children: "A" }),
        "Kiln Geometry"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Volumes from kiln dimensions" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Diameter D",
            unit: "m",
            value: geom.diameter,
            onChange: set("diameter"),
            placeholder: "4.5",
            ocid: "kiln_geometry.diameter"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Length L",
            unit: "m",
            value: geom.length,
            onChange: set("length"),
            placeholder: "75",
            ocid: "kiln_geometry.length"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "BZ Length",
            unit: "m",
            value: geom.burningZoneLength,
            onChange: set("burningZoneLength"),
            placeholder: "15",
            ocid: "kiln_geometry.bz_length"
          }
        )
      ] }),
      results ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 pt-2 border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Kiln Volume",
            value: results.kilnVol,
            unit: "m³",
            formula: "V = π/4 × D² × L",
            ocid: "kiln_geometry.kiln_volume"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Burning Zone Volume",
            value: results.bzVol,
            unit: "m³",
            formula: "V_bz = π/4 × D² × L_bz",
            ocid: "kiln_geometry.bz_volume"
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "text-center py-6 text-muted-foreground text-xs",
          "data-ocid": "kiln_geometry.empty_state",
          children: "Enter valid dimensions to compute volumes"
        }
      )
    ] })
  ] });
}
function CardB({
  loading,
  setLoading
}) {
  const set = (k) => (e) => setLoading((p) => ({ ...p, [k]: e.target.value }));
  const results = reactExports.useMemo(() => {
    const clinker = Number.parseFloat(loading.clinkerOutput);
    const feed = Number.parseFloat(loading.feedRate);
    const D = Number.parseFloat(loading.diameter);
    const L = Number.parseFloat(loading.length);
    if (!Number.isFinite(clinker) || clinker <= 0) return null;
    if (!Number.isFinite(feed) || feed <= 0) return null;
    if (!Number.isFinite(D) || D <= 0) return null;
    if (!Number.isFinite(L) || L <= 0) return null;
    const kilnVol = Math.PI / 4 * D * D * L;
    const svl = clinker / kilnVol;
    const vl = feed / (kilnVol * 1.4) * 100;
    return { svl: svl.toFixed(3), svlRaw: svl, vl: vl.toFixed(2), vlRaw: vl };
  }, [loading]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "kiln_loading.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-orange-500/15 text-orange-600 dark:text-orange-400 rounded px-1.5 py-0.5", children: "B" }),
        "Kiln Loading"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Specific volume & volumetric loading" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Clinker Output",
            unit: "t/day",
            value: loading.clinkerOutput,
            onChange: set("clinkerOutput"),
            placeholder: "3500",
            ocid: "kiln_loading.clinker_output"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Feed Rate",
            unit: "t/h",
            value: loading.feedRate,
            onChange: set("feedRate"),
            placeholder: "280",
            ocid: "kiln_loading.feed_rate"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Diameter D",
            unit: "m",
            value: loading.diameter,
            onChange: set("diameter"),
            placeholder: "4.5",
            ocid: "kiln_loading.diameter"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Length L",
            unit: "m",
            value: loading.length,
            onChange: set("length"),
            placeholder: "75",
            ocid: "kiln_loading.length"
          }
        )
      ] }),
      results ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 pt-2 border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Specific Volume Loading",
            value: results.svl,
            unit: "t/m³/day",
            formula: "SVL = Clinker / (π/4 × D² × L)",
            low: 1.2,
            high: 1.8,
            rangeLabel: "1.2–1.8 (good), >2.0 overloaded",
            ocid: "kiln_loading.svl"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Volumetric Loading",
            value: results.vl,
            unit: "%",
            formula: "VL = Feed Rate / (π/4 × D² × L × 1.4) × 100",
            low: 10,
            high: 15,
            rangeLabel: "10–15% normal range",
            ocid: "kiln_loading.vl"
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "text-center py-6 text-muted-foreground text-xs",
          "data-ocid": "kiln_loading.empty_state",
          children: "Enter all inputs to compute loading"
        }
      )
    ] })
  ] });
}
function CardC({
  thermal,
  setThermal
}) {
  const set = (k) => (e) => setThermal((p) => ({ ...p, [k]: e.target.value }));
  const results = reactExports.useMemo(() => {
    const heat = Number.parseFloat(thermal.heatInput);
    const D = Number.parseFloat(thermal.diameter);
    const L = Number.parseFloat(thermal.length);
    const inc = Number.parseFloat(thermal.inclination);
    const n = Number.parseFloat(thermal.rotationSpeed);
    if (!Number.isFinite(heat) || heat <= 0) return null;
    if (!Number.isFinite(D) || D <= 0) return null;
    if (!Number.isFinite(L) || L <= 0) return null;
    if (!Number.isFinite(inc) || inc <= 0) return null;
    if (!Number.isFinite(n) || n <= 0) return null;
    const manualBz = Number.parseFloat(thermal.bzVolume);
    const bzVol = Number.isFinite(manualBz) && manualBz > 0 ? manualBz : Math.PI / 4 * D * D * 15;
    const stl = heat / bzVol / 1e6;
    const rt = 1.77 * Math.sqrt(inc) * L / (D * n);
    return { stl: stl.toFixed(3), stlRaw: stl, rt: rt.toFixed(1), rtRaw: rt };
  }, [thermal]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "kiln_thermal.card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-orange-500/15 text-orange-600 dark:text-orange-400 rounded px-1.5 py-0.5", children: "C" }),
        "Thermal Loading & Residence Time"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Specific thermal load and material residence time" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Heat Input",
            unit: "kcal/h",
            value: thermal.heatInput,
            onChange: set("heatInput"),
            placeholder: "280000000",
            ocid: "kiln_thermal.heat_input"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "BZ Volume (optional)",
            unit: "m³",
            value: thermal.bzVolume,
            onChange: set("bzVolume"),
            placeholder: "auto from Card A",
            ocid: "kiln_thermal.bz_volume"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Length L",
            unit: "m",
            value: thermal.length,
            onChange: set("length"),
            placeholder: "75",
            ocid: "kiln_thermal.length"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Diameter D",
            unit: "m",
            value: thermal.diameter,
            onChange: set("diameter"),
            placeholder: "4.5",
            ocid: "kiln_thermal.diameter"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Inclination",
            unit: "%",
            value: thermal.inclination,
            onChange: set("inclination"),
            placeholder: "3.5",
            ocid: "kiln_thermal.inclination"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          InputField,
          {
            label: "Rotation Speed n",
            unit: "RPM",
            value: thermal.rotationSpeed,
            onChange: set("rotationSpeed"),
            placeholder: "3.5",
            ocid: "kiln_thermal.rotation_speed"
          }
        )
      ] }),
      results ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 pt-2 border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Specific Thermal Loading",
            value: results.stl,
            unit: "×10⁶ kcal/m³/h",
            formula: "STL = Heat Input / BZ Volume",
            low: 3.5,
            high: 4.5,
            rangeLabel: "3.5–4.5 ×10⁶ kcal/m³/h",
            ocid: "kiln_thermal.stl"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Residence Time",
            value: results.rt,
            unit: "min",
            formula: "t = 1.77 × √(Inc%) × L / (D × n)",
            low: 20,
            high: 30,
            rangeLabel: "20–30 min",
            ocid: "kiln_thermal.residence_time"
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "text-center py-6 text-muted-foreground text-xs",
          "data-ocid": "kiln_thermal.empty_state",
          children: "Enter valid inputs to compute thermal loading"
        }
      )
    ] })
  ] });
}
function CardD({
  materials,
  setMaterials,
  totalProportion,
  propOk
}) {
  const setField = (idx, key) => (e) => setMaterials(
    (prev) => prev.map((m, i) => i === idx ? { ...m, [key]: e.target.value } : m)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "raw_mix.inputs_card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-primary/15 text-primary rounded px-1.5 py-0.5", children: "D" }),
        "Material Composition Input"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Enter oxide chemistry for each raw material" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-6 gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wide", children: "Material" }),
        ["CaO", "SiO₂", "Al₂O₃", "Fe₂O₃", "Blend %"].map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-[10px] font-semibold text-muted-foreground uppercase tracking-wide text-center",
            children: h
          },
          h
        ))
      ] }),
      materials.map((mat, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "grid grid-cols-6 gap-1.5 items-center",
          "data-ocid": `raw_mix.material.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: mat.name,
                onChange: setField(idx, "name"),
                className: "h-8 text-xs px-2",
                "data-ocid": `raw_mix.material.${idx + 1}.name`
              }
            ),
            ["cao", "sio2", "al2o3", "fe2o3", "proportion"].map(
              (key) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "number",
                  step: "0.1",
                  min: "0",
                  max: "100",
                  value: mat[key],
                  onChange: setField(idx, key),
                  className: "h-8 text-xs px-2",
                  "data-ocid": `raw_mix.${mat.name.toLowerCase().replace(/\s+/g, "_")}.${key}.input`
                },
                key
              )
            )
          ]
        },
        mat.name
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-6 gap-1.5 items-center border-t border-border pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground", children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `text-center text-sm font-bold font-mono rounded px-1 ${propOk ? "text-green-600 dark:text-green-400" : "text-destructive"}`,
            "data-ocid": "raw_mix.proportion_total",
            children: [
              totalProportion,
              "%"
            ]
          }
        )
      ] }),
      !propOk && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-xs text-destructive",
          "data-ocid": "raw_mix.proportion.field_error",
          children: "Total blend must sum to 100%"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/50 p-3 text-xs text-muted-foreground border border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground mb-1", children: "Target Ranges" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
          "• LSF: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "95–100" }),
          " | SR: ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "2.0–3.0" }),
          " | AR:",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "1.5–2.5" })
        ] })
      ] })
    ] })
  ] });
}
function CardE({ mix }) {
  if (!mix)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      CardContent,
      {
        className: "py-16 text-center",
        "data-ocid": "raw_mix.blended.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-10 w-10 text-muted-foreground/40 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Fill material compositions to see blended oxides" })
        ]
      }
    ) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "raw_mix.blended_card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-primary/15 text-primary rounded px-1.5 py-0.5", children: "E" }),
        "Blended Composition & Moduli"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Weighted oxide averages and cement moduli" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-4 gap-2", children: [
        { label: "CaO", value: mix.cao },
        { label: "SiO₂", value: mix.sio2 },
        { label: "Al₂O₃", value: mix.al2o3 },
        { label: "Fe₂O₃", value: mix.fe2o3 }
      ].map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-muted/40 rounded-md p-2.5 text-center border border-border",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground mb-0.5", children: o.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-bold font-mono text-foreground", children: [
              o.value,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-normal text-muted-foreground", children: "%" })
            ] })
          ]
        },
        o.label
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 pt-1 border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Lime Saturation Factor (LSF)",
            value: mix.lsf,
            unit: "",
            formula: "CaO / (2.8×SiO₂ + 1.2×Al₂O₃ + 0.65×Fe₂O₃) × 100",
            low: 95,
            high: 100,
            rangeLabel: "95–100 optimal; <90 soft burn; >100 excess lime",
            ocid: "raw_mix.lsf"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Silica Ratio (SR)",
            value: mix.sr,
            unit: "",
            formula: "SR = SiO₂ / (Al₂O₃ + Fe₂O₃)",
            low: 2,
            high: 3,
            rangeLabel: "2.0–3.0 optimal",
            ocid: "raw_mix.sr"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ResultRow,
          {
            label: "Alumina Ratio (AR)",
            value: mix.ar,
            unit: "",
            formula: "AR = Al₂O₃ / Fe₂O₃",
            low: 1.5,
            high: 2.5,
            rangeLabel: "1.5–2.5 optimal",
            ocid: "raw_mix.ar"
          }
        )
      ] })
    ] })
  ] });
}
const PHASE_COLORS = {
  "C₃S (Alite)": "bg-blue-500",
  "C₂S (Belite)": "bg-emerald-500",
  "C₃A (Aluminate)": "bg-orange-500",
  "C₄AF (Ferrite)": "bg-rose-500"
};
function PhaseBar({
  label,
  value,
  low,
  high
}) {
  const num = Number.parseFloat(value);
  const pct = Number.isFinite(num) ? Math.min(Math.max(num, 0), 100) : 0;
  const color = PHASE_COLORS[label] ?? "bg-primary";
  const rating = getRating(pct, low, high);
  const ratingColor = rating === "optimal" ? "text-green-600 dark:text-green-400" : rating === "near" ? "text-yellow-600 dark:text-yellow-400" : "text-destructive";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `text-sm font-bold font-mono ${ratingColor}`, children: [
        value,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted/60 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `h-full rounded-full transition-all ${color}`,
        style: { width: `${pct}%` }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[10px] text-muted-foreground", children: [
      "Benchmark: ",
      low,
      "–",
      high,
      "%"
    ] })
  ] });
}
function CardF({ mix }) {
  if (!mix)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      CardContent,
      {
        className: "py-16 text-center",
        "data-ocid": "raw_mix.bogue.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-10 w-10 text-muted-foreground/40 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Computed from Card D once blended" })
        ]
      }
    ) });
  const phases = [
    {
      label: "C₃S (Alite)",
      value: mix.c3s,
      note: "Early strength",
      formula: "4.07·CaO − 7.6·SiO₂ − 6.72·Al₂O₃ − 1.43·Fe₂O₃",
      low: 60,
      high: 70
    },
    {
      label: "C₂S (Belite)",
      value: mix.c2s,
      note: "Late strength",
      formula: "2.87·SiO₂ − 0.754·C₃S",
      low: 10,
      high: 20
    },
    {
      label: "C₃A (Aluminate)",
      value: mix.c3a,
      note: "Heat / sulfate resistance",
      formula: "2.65·Al₂O₃ − 1.69·Fe₂O₃",
      low: 8,
      high: 12
    },
    {
      label: "C₄AF (Ferrite)",
      value: mix.c4af,
      note: "Color / resistance",
      formula: "3.04·Fe₂O₃",
      low: 8,
      high: 12
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "raw_mix.bogue_card", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold bg-primary/15 text-primary rounded px-1.5 py-0.5", children: "F" }),
        "Bogue Phase Composition"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Clinker mineralogy from blended oxides (SO₃ assumed 0)" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "space-y-5", children: phases.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PhaseBar,
        {
          label: p.label,
          value: p.value,
          low: p.low,
          high: p.high
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] text-muted-foreground", children: p.note }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FormulaTag, { formula: p.formula })
    ] }, p.label)) })
  ] });
}
function RawMixDesigner() {
  const [geom, setGeom] = reactExports.useState(defaultGeom);
  const [loading, setLoading] = reactExports.useState(defaultLoading);
  const [thermal, setThermal] = reactExports.useState(defaultThermal);
  const [materials, setMaterials] = reactExports.useState(defaultMaterials);
  const resetKiln = () => {
    setGeom(defaultGeom);
    setLoading(defaultLoading);
    setThermal(defaultThermal);
  };
  const resetMix = () => setMaterials(defaultMaterials);
  const mixResults = reactExports.useMemo(() => {
    const totalProp = materials.reduce(
      (s, m) => s + (Number.parseFloat(m.proportion) || 0),
      0
    );
    if (totalProp <= 0) return null;
    let cao = 0;
    let sio2 = 0;
    let al2o3 = 0;
    let fe2o3 = 0;
    for (const m of materials) {
      const p = (Number.parseFloat(m.proportion) || 0) / 100;
      cao += p * (Number.parseFloat(m.cao) || 0);
      sio2 += p * (Number.parseFloat(m.sio2) || 0);
      al2o3 += p * (Number.parseFloat(m.al2o3) || 0);
      fe2o3 += p * (Number.parseFloat(m.fe2o3) || 0);
    }
    const denom = 2.8 * sio2 + 1.2 * al2o3 + 0.65 * fe2o3;
    const lsf = denom > 0 ? cao / denom * 100 : 0;
    const sr = al2o3 + fe2o3 > 0 ? sio2 / (al2o3 + fe2o3) : 0;
    const ar = fe2o3 > 0 ? al2o3 / fe2o3 : 0;
    const c3s = 4.07 * cao - 7.6 * sio2 - 6.72 * al2o3 - 1.43 * fe2o3;
    const c2s = 2.87 * sio2 - 0.754 * c3s;
    const c3a = 2.65 * al2o3 - 1.69 * fe2o3;
    const c4af = 3.04 * fe2o3;
    return {
      totalProportion: totalProp.toFixed(1),
      cao: cao.toFixed(2),
      sio2: sio2.toFixed(2),
      al2o3: al2o3.toFixed(2),
      fe2o3: fe2o3.toFixed(2),
      lsf: lsf.toFixed(1),
      lsfNum: lsf,
      sr: sr.toFixed(2),
      srNum: sr,
      ar: ar.toFixed(2),
      arNum: ar,
      c3s: Math.max(0, c3s).toFixed(1),
      c2s: Math.max(0, c2s).toFixed(1),
      c3a: Math.max(0, c3a).toFixed(1),
      c4af: Math.max(0, c4af).toFixed(1),
      propOk: Math.abs(totalProp - 100) < 0.1
    };
  }, [materials]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/tools",
          className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-5",
          "data-ocid": "raw_mix.back_link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
            " Back to Tools"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-5 w-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Kiln & Raw Mill" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl md:text-3xl font-bold font-display text-foreground", children: "Kiln Throughput & Raw Mix Designer" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-2xl mt-2", children: "Two independent calculators: analyze kiln geometry, loading, and thermal performance — then design your raw mix with oxide chemistry, moduli (LSF, SR, AR), and Bogue clinker phases." })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "kiln_throughput.section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Factory, { className: "h-5 w-5 text-orange-500" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-foreground", children: "Kiln Throughput Calculator" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Calculate kiln capacity, loading and residence time from dimensions" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: resetKiln,
              "data-ocid": "kiln_throughput.reset_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-3.5 w-3.5 mr-1.5" }),
                " Reset"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardA, { geom, setGeom }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardB, { loading, setLoading }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardC, { thermal, setThermal })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionDivider, { label: "Section 2 — Raw Mix Moduli" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "raw_mix.section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 mb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FlaskConical, { className: "h-5 w-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-foreground", children: "Raw Mix Moduli Calculator" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Calculate LSF, silica ratio, alumina ratio, and Bogue phases from oxide composition" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: resetMix,
              "data-ocid": "raw_mix.reset_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { className: "h-3.5 w-3.5 mr-1.5" }),
                " Reset"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CardD,
            {
              materials,
              setMaterials,
              totalProportion: (mixResults == null ? void 0 : mixResults.totalProportion) ?? "0.0",
              propOk: (mixResults == null ? void 0 : mixResults.propOk) ?? false
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardE, { mix: mixResults }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardF, { mix: mixResults })
        ] })
      ] })
    ] })
  ] });
}
export {
  RawMixDesigner as default
};
