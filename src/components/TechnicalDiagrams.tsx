import React from "react";

export type DiagramVariant =
  | "pressure-cascade"
  | "logger-grid"
  | "cqv-vmodel"
  | "gas-sampling"
  | "utility-loop"
  | "thermal-cycle";

interface DiagramStep {
  code: string;
  label: string;
  detail: string;
}

const DIAGRAM_DATA: Record<
  DiagramVariant,
  { heading: string; caption: string; nodes: DiagramStep[] }
> = {
  "pressure-cascade": {
    heading: "Cleanroom Pressure Cascade & Airflow Direction Concept",
    caption:
      "Illustrative differential protection concept from higher-grade core toward outer support corridors (exact Pa targets follow client HVAC URS).",
    nodes: [
      { code: "GRADE A / B", label: "Critical Sterile Core", detail: "Unidirectional LAF / Highest positive pressure" },
      { code: "AIRLOCK", label: "MAL / PAL Buffer", detail: "Step-down pressure cascade & door interlock" },
      { code: "GRADE C", label: "Formulation / Prep", detail: "HEPA supply, controlled ACPH & particle class" },
      { code: "GRADE D", label: "Support Corridor", detail: "Baseline differential reference & recovery" },
    ],
  },
  "logger-grid": {
    heading: "3D Spatial Storage Temperature Mapping Grid Concept",
    caption:
      "Illustrative multi-elevation sensor distribution across top, mid, and low rack levels plus boundary risk points (not measured test data).",
    nodes: [
      { code: "TOP TIER", label: "Upper Rack / Ceiling", detail: "Captures roof heat load & warm air stratification" },
      { code: "MID TIER", label: "Core Product Zone", detail: "Verifies ambient/cold storage uniformity across bays" },
      { code: "LOW TIER", label: "Floor & Door Zones", detail: "Evaluates dock drafts, slab cooling & recovery" },
      { code: "EMS MAP", label: "Worst-Case Probe Basis", detail: "Justifies permanent EMS sensor locations" },
    ],
  },
  "cqv-vmodel": {
    heading: "Risk-Based Verification & Traceability Lifecycle",
    caption:
      "Conceptual engineering & validation V-model linking user requirements directly to executed IQ, OQ, and PQ acceptance evidence.",
    nodes: [
      { code: "URS / DQ", label: "Requirements & Design", detail: "Scope definition, risk assessment & design review" },
      { code: "FAT / IQ", label: "Installation Check", detail: "Mechanical/utility conformance, MOC & calibration" },
      { code: "OQ", label: "Operational Testing", detail: "Functional ranges, alarms, interlocks & security" },
      { code: "PQ / VSR", label: "Performance Release", detail: "Repeated process runs, deviations & final report" },
    ],
  },
  "gas-sampling": {
    heading: "Point-of-Use Compressed Air & Gas Qualification Flow",
    caption:
      "Illustrative sampling workflow from header filtration to calibrated point-of-use instrumentation (limits follow specific gas & ISO/pharmacopeial criteria).",
    nodes: [
      { code: "HEADER", label: "Compressor & Dryers", detail: "Generation, moisture removal & pre-filtration" },
      { code: "DROP", label: "Point-of-Use Valve", detail: "Sanitary depressurization & manifold connection" },
      { code: "TEST", label: "Purity Parameters", detail: "Particulates, pressure dew point, oil & microbial" },
      { code: "DOSSIER", label: "Traceable Report", detail: "Calibration certificates & limit evaluation" },
    ],
  },
  "utility-loop": {
    heading: "Sanitary Pharmaceutical Utility Distribution Qualification",
    caption:
      "Illustrative closed-loop utility qualification sequence covering generation, continuous sanitization, and multi-phase point-of-use sampling.",
    nodes: [
      { code: "GENERATION", label: "PW / WFI / Steam Skid", detail: "P&ID, orbital welds, slope & passivation IQ" },
      { code: "LOOP OQ", label: "Return & Sanitization", detail: "Turbulent flow velocity, temp & conductivity checks" },
      { code: "PHASE 1-3", label: "Water PQ Sampling", detail: "Structured point-of-use chemical & microbial matrix" },
      { code: "CONTROL", label: "Routine Monitoring", detail: "Baseline trending & ongoing sampling SOP support" },
    ],
  },
  "thermal-cycle": {
    heading: "Thermal Equipment Heat Distribution & Penetration Profile",
    caption:
      "Illustrative cycle monitoring stages across heat-up, equilibration, dwell hold, and cooling/recovery (parameters follow client cycle specs).",
    nodes: [
      { code: "HEAT-UP", label: "Pre-Calibrated Probes", detail: "Chamber corners, exhaust/drain & load core probes" },
      { code: "EQUILIBRATE", label: "Lag Assessment", detail: "Tracks slowest-to-heat load penetration point" },
      { code: "DWELL HOLD", label: "Uniformity / F0", detail: "Verifies chamber band & lethality/BI challenge" },
      { code: "RECOVERY", label: "Post-Cal & Report", detail: "Post-study accuracy check & signed summary dossier" },
    ],
  },
};

export function TechnicalWorkflowDiagram({ variant }: { variant: DiagramVariant }) {
  const data = DIAGRAM_DATA[variant];

  return (
    <div className="rounded-xl border border-[#D7E0E4] bg-[#10263A] text-white p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2DD4BF]">
            Conceptual Technical Workflow
          </span>
          <h3 className="font-heading text-lg sm:text-xl font-bold text-white mt-1">
            {data.heading}
          </h3>
        </div>
        <span className="font-mono text-[11px] text-white/70 bg-white/10 px-2.5 py-1 rounded self-start sm:self-auto">
          Illustrative Diagram
        </span>
      </div>

      {/* Responsive card-connected grid: stacks cleanly on 320px mobile, 4-col connected flow on lg */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.nodes.map((node, idx) => (
          <div
            key={node.code}
            className="relative rounded-lg border border-white/15 bg-[#0A1A29] p-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#087F66] text-white">
                  {node.code}
                </span>
                <span className="font-mono text-[11px] text-white/50">
                  0{idx + 1}
                </span>
              </div>
              <div className="font-heading text-sm font-bold text-white">
                {node.label}
              </div>
              <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                {node.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[11px] text-white/65 leading-relaxed">
        {data.caption}
      </p>
    </div>
  );
}
