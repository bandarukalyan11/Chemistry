import type { CSSProperties } from "react";

interface MolProps {
  /** Rendered width in stage pixels. */
  size?: number;
  /** Blinking eyes and a smile: story slides only. */
  face?: boolean;
  glow?: boolean;
  className?: string;
  style?: CSSProperties;
}

function Eye({ x, y, r = 10 }: { x: number; y: number; r?: number }) {
  return (
    <g className="blink fx-box">
      <circle cx={x} cy={y} r={r} className="fill-foreground" />
      <circle cx={x + r * 0.15} cy={y + r * 0.1} r={r * 0.5} className="fill-abyss" />
    </g>
  );
}

function Atom({ x, y, r, className }: { x: number; y: number; r: number; className: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} className={className} />
      <circle cx={x - r * 0.35} cy={y - r * 0.38} r={r * 0.2} className="fill-foreground" opacity={0.4} />
    </g>
  );
}

/** Oxygen: two atoms joined by a double bond (O=O). */
export function O2Molecule({ size = 240, face = false, glow = true, className, style }: MolProps) {
  return (
    <svg
      width={size}
      height={(size * 140) / 240}
      viewBox="0 0 240 140"
      className={className}
      style={{ overflow: "visible", ...(glow ? { filter: "drop-shadow(0 0 16px var(--o2))" } : {}), ...style }}
      aria-hidden="true"
    >
      <line x1="96" y1="59" x2="144" y2="59" className="stroke-foreground" strokeWidth="7" strokeLinecap="round" />
      <line x1="96" y1="81" x2="144" y2="81" className="stroke-foreground" strokeWidth="7" strokeLinecap="round" />
      <Atom x={60} y={70} r={48} className="fill-o2" />
      <Atom x={180} y={70} r={48} className="fill-o2" />
      {face && (
        <>
          <Eye x={72} y={62} />
          <Eye x={168} y={62} />
          <path d="M104 100 Q120 114 136 100" className="stroke-foreground" strokeWidth="5" fill="none" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/** Carbon dioxide: linear O=C=O with two double bonds. */
export function CO2Molecule({ size = 300, face = false, glow = true, className, style }: MolProps) {
  return (
    <svg
      width={size}
      height={(size * 120) / 300}
      viewBox="0 0 300 120"
      className={className}
      style={{ overflow: "visible", ...(glow ? { filter: "drop-shadow(0 0 16px var(--co2))" } : {}), ...style }}
      aria-hidden="true"
    >
      {[84, 180].map((x) => (
        <g key={x}>
          <line x1={x} y1="50" x2={x + 36} y2="50" className="stroke-foreground" strokeWidth="6" strokeLinecap="round" />
          <line x1={x} y1="70" x2={x + 36} y2="70" className="stroke-foreground" strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
      <Atom x={48} y={60} r={40} className="fill-co2" />
      <Atom x={252} y={60} r={40} className="fill-co2" />
      <Atom x={150} y={60} r={36} className="fill-steel" />
      {face && (
        <>
          <Eye x={138} y={54} r={8} />
          <Eye x={162} y={54} r={8} />
          <path d="M140 74 Q150 81 160 74" className="stroke-abyss" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

/** Carbon monoxide, the villain: dark silhouette with one glowing red eye. */
export function COMolecule({ size = 200, glow = true, className, style }: MolProps) {
  return (
    <svg
      width={size}
      height={(size * 120) / 200}
      viewBox="0 0 200 120"
      className={className}
      style={{ overflow: "visible", ...(glow ? { filter: "drop-shadow(0 0 14px var(--taxi))" } : {}), ...style }}
      aria-hidden="true"
    >
      {[46, 60, 74].map((y) => (
        <line key={y} x1="84" y1={y} x2="118" y2={y} className="stroke-steel" strokeWidth="5" strokeLinecap="round" />
      ))}
      <circle cx="52" cy="60" r="42" className="fill-co stroke-abyss" strokeWidth="3" />
      <circle cx="150" cy="60" r="38" className="fill-co stroke-abyss" strokeWidth="3" />
      <path d="M22 44 L80 30" className="stroke-abyss" strokeWidth="7" strokeLinecap="round" />
      <circle cx="58" cy="56" r="11" className="fill-coral pulse-soft fx-box" style={{ filter: "drop-shadow(0 0 8px var(--coral))" }} />
      <circle cx="58" cy="56" r="4" className="fill-abyss" />
    </svg>
  );
}

/** Small water molecule used when oxygen becomes water. */
export function H2OMolecule({ size = 90 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 80) / 100} viewBox="0 0 100 80" style={{ overflow: "visible" }} aria-hidden="true">
      <circle cx="22" cy="58" r="15" className="fill-foreground" />
      <circle cx="78" cy="58" r="15" className="fill-foreground" />
      <circle cx="50" cy="34" r="27" className="fill-o2" />
    </svg>
  );
}
