"use client";

import { useState } from "react";

// One triangular slab of the sandwich, drawn as a top face plus the two
// side faces that point toward the viewer.
const L = [30, 90];
const R = [290, 60];
const B = [190, 160];

function Slab({
  thickness,
  face,
  side,
  grow = 0,
}: {
  thickness: number;
  face: string;
  side: string;
  grow?: number;
}) {
  const l = [L[0] - grow, L[1]];
  const r = [R[0] + grow, R[1] - grow / 3];
  const b = [B[0], B[1] + grow];
  const t = thickness;
  return (
    <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round">
      <polygon
        fill={side}
        points={`${l} ${b} ${b[0]},${b[1] + t} ${l[0]},${l[1] + t}`}
      />
      <polygon
        fill={side}
        points={`${b} ${r} ${r[0]},${r[1] + t} ${b[0]},${b[1] + t}`}
      />
      <polygon fill={face} points={`${l} ${r} ${b}`} />
    </g>
  );
}

function GrillMarks() {
  return (
    <g stroke="var(--crust)" strokeWidth="3" strokeLinecap="round">
      {[0.25, 0.45, 0.65].map((t) => (
        <line
          key={t}
          x1={L[0] + (B[0] - L[0]) * t + 10}
          y1={L[1] + (B[1] - L[1]) * t - 2}
          x2={R[0] + (B[0] - R[0]) * t - 12}
          y2={R[1] + (B[1] - R[1]) * t}
        />
      ))}
    </g>
  );
}

function Label({
  y,
  bend,
  children,
}: {
  y: number;
  bend: number;
  children: string;
}) {
  return (
    <g>
      <polyline
        fill="none"
        stroke="var(--ink)"
        strokeWidth="1.5"
        points={`${R[0] + 6},${y} ${R[0] + 26},${y + bend} ${R[0] + 40},${y + bend}`}
      />
      <text x={R[0] + 46} y={y + bend + 6} stroke="none">
        {children}
      </text>
    </g>
  );
}

export default function SandwichFigure() {
  const [hugging, setHugging] = useState(false);

  return (
    <figure id="family-hug">
      <button
        type="button"
        className="fig"
        aria-pressed={hugging}
        aria-label="Our family hug, illustrated as a grilled cheese sandwich"
        onClick={() => setHugging((h) => !h)}
      >
        <svg viewBox="0 0 480 470" aria-hidden="true">
          <g
            className="guides"
            stroke="var(--ink)"
            strokeWidth="1.5"
            strokeDasharray="3 6"
          >
            <line x1={L[0]} y1={L[1] + 24} x2={L[0]} y2={L[1] + 265} />
            <line x1={R[0]} y1={R[1] + 24} x2={R[0]} y2={R[1] + 265} />
            <line x1={B[0]} y1={B[1] + 24} x2={B[0]} y2={B[1] + 265} />
          </g>

          <g className="layer bottom">
            <g transform="translate(0 265)">
              <Slab thickness={24} face="var(--bread)" side="var(--crust)" />
              <Label y={R[1] + 14} bend={30}>
                M
              </Label>
            </g>
          </g>

          <g transform="translate(0 135)">
            <Slab
              thickness={8}
              face="var(--cheese)"
              side="var(--cheese)"
              grow={9}
            />
            <g fill="var(--cheese)" stroke="var(--ink)" strokeWidth="2.5">
              <path d="M79 121 v15 a7 7 0 0 0 14 0 v-9" />
              <path d="M133 148 v9 a6 6 0 0 0 12 0 v-4" />
              <path d="M236 128 v12 a6 6 0 0 0 12 0 v-23" />
            </g>
            <Label y={R[1] + 4} bend={0}>
              G, the cheese
            </Label>
          </g>

          <g className="layer top">
            <Slab thickness={24} face="var(--bread)" side="var(--crust)" />
            <GrillMarks />
            <Label y={R[1]} bend={-26}>
              Me
            </Label>
          </g>
        </svg>
        <span className="caption">
          <strong>Fig. 1</strong> Our family hug,{" "}
          {hugging ? "assembled" : "exploded view"}.{" "}
          <span className="hug-action">
            {hugging ? "Let go." : "Press to hug."}
          </span>
        </span>
      </button>
    </figure>
  );
}
