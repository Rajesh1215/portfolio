"use client";

import { useRef, useState } from "react";

// Line chart of training loss vs images seen, log-scale y.
// Colours come from --series-N CSS variables so light/dark each use their own validated steps.
const W = 720;
const H = 340;
const M = { l: 52, r: 60, t: 14, b: 42 };
const X_MAX = 530;
const Y_MIN = 0.015;
const Y_MAX = 2;
const X_TICKS = [0, 100, 200, 300, 400, 500];
const Y_TICKS = [0.02, 0.05, 0.1, 0.2, 0.5, 1];

const sx = (x) => M.l + (x / X_MAX) * (W - M.l - M.r);
const sy = (y) =>
  M.t + (1 - (Math.log(y) - Math.log(Y_MIN)) / (Math.log(Y_MAX) - Math.log(Y_MIN))) * (H - M.t - M.b);
const fmt = (y) => y.toFixed(y < 0.1 ? 3 : 2);

export default function LossChart({ series, caption }) {
  const svgRef = useRef(null);
  const [hover, setHover] = useState(null); // index into points

  const maxLen = Math.max(...series.map((s) => s.points.length));

  function onMove(e) {
    const box = svgRef.current.getBoundingClientRect();
    const vx = ((e.clientX - box.left) / box.width) * W;
    const x = ((vx - M.l) / (W - M.l - M.r)) * X_MAX;
    const i = Math.round(x / 5) - 1;
    setHover(i < 0 || i >= maxLen ? null : i);
  }

  const hx = hover != null ? (hover + 1) * 5 : null;
  const hits = hover != null ? series.filter((s) => s.points[hover]).map((s) => ({ s, p: s.points[hover] })) : [];
  const tipLeft = hx != null ? (sx(hx) / W) * 100 : 0;

  return (
    <figure className="mt-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted" aria-hidden="true">
        {series.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-2">
            <span className="inline-block h-0.5 w-5 rounded" style={{ background: s.color }} />
            {s.name}
          </span>
        ))}
        <span className="ml-auto text-xs">log scale</span>
      </div>

      <div className="relative mt-3 rounded-xl border border-border bg-surface p-2 sm:p-3">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full touch-none select-none"
          role="img"
          aria-label={caption}
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={() => setHover(null)}
        >
          {/* grid + y axis */}
          {Y_TICKS.map((t) => (
            <g key={t}>
              <line x1={M.l} x2={W - M.r} y1={sy(t)} y2={sy(t)} stroke="var(--grid)" strokeWidth="1" />
              <text x={M.l - 8} y={sy(t)} dy="0.32em" textAnchor="end" fontSize="12" fill="var(--muted)">
                {t}
              </text>
            </g>
          ))}
          {/* x axis */}
          <line x1={M.l} x2={W - M.r} y1={H - M.b} y2={H - M.b} stroke="var(--border)" strokeWidth="1" />
          {X_TICKS.map((t) => (
            <text key={t} x={sx(t)} y={H - M.b + 18} textAnchor="middle" fontSize="12" fill="var(--muted)">
              {t === 0 ? "0" : `${t}k`}
            </text>
          ))}
          <text x={(M.l + W - M.r) / 2} y={H - 4} textAnchor="middle" fontSize="12" fill="var(--muted)">
            Training images seen
          </text>
          <text
            transform={`translate(13 ${(M.t + H - M.b) / 2}) rotate(-90)`}
            textAnchor="middle"
            fontSize="12"
            fill="var(--muted)"
          >
            Loss (MSE)
          </text>

          {/* lines */}
          {series.map((s) => (
            <path
              key={s.key}
              d={s.points.map((p, i) => `${i ? "L" : "M"}${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join("")}
              fill="none"
              stroke={s.color}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}

          {/* direct labels at line ends */}
          {series.map((s) => {
            const last = s.points[s.points.length - 1];
            const offset = s.key === "unet" ? -12 : 14;
            return (
              <g key={s.key}>
                <circle cx={sx(last.x)} cy={sy(last.y)} r="4" fill={s.color} stroke="var(--surface)" strokeWidth="2" />
                <text x={sx(last.x) + 8} y={sy(last.y) + offset} fontSize="12" fontWeight="600" fill="var(--text)">
                  {s.name}
                </text>
              </g>
            );
          })}

          {/* crosshair */}
          {hx != null && (
            <g pointerEvents="none">
              <line x1={sx(hx)} x2={sx(hx)} y1={M.t} y2={H - M.b} stroke="var(--muted)" strokeWidth="1" strokeDasharray="3 3" />
              {hits.map(({ s, p }) => (
                <circle key={s.key} cx={sx(p.x)} cy={sy(p.y)} r="5" fill={s.color} stroke="var(--surface)" strokeWidth="2" />
              ))}
            </g>
          )}
        </svg>

        {hx != null && (
          <div
            className="pointer-events-none absolute top-3 z-10 min-w-36 rounded-lg border border-border bg-bg px-3 py-2 text-xs shadow-sm"
            style={tipLeft > 60 ? { right: `${100 - tipLeft + 2}%` } : { left: `${tipLeft + 2}%` }}
          >
            <div className="font-semibold text-text">{hx}k images</div>
            {hits.map(({ s, p }) => (
              <div key={s.key} className="mt-1 flex items-center justify-between gap-4 text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2 w-2 rounded-full" style={{ background: s.color }} />
                  {s.name}
                </span>
                <span className="font-medium tabular-nums text-text">{fmt(p.y)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {caption && <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>}

      <details className="mt-2 text-sm text-muted">
        <summary className="cursor-pointer hover:text-text">Show as table</summary>
        <div className="mt-2 max-h-64 overflow-auto rounded-lg border border-border">
          <table className="w-full text-left tabular-nums">
            <thead className="sticky top-0 bg-surface text-text">
              <tr>
                <th className="px-3 py-1.5 font-medium">Images seen</th>
                {series.map((s) => (
                  <th key={s.key} className="px-3 py-1.5 font-medium">
                    {s.name} loss
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: maxLen }, (_, i) => (
                <tr key={i} className="border-t border-border">
                  <td className="px-3 py-1">{(i + 1) * 5}k</td>
                  {series.map((s) => (
                    <td key={s.key} className="px-3 py-1">
                      {s.points[i] ? fmt(s.points[i].y) : "–"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
