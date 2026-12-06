type Props = { size?: number; compact?: boolean };

/** Lightweight CSS isometric cube mark; no WebGL context or animation loop required. */
export default function Brand3D({ size = 46, compact = false }: Props) {
  return (
    <span
      className={compact ? "brand3d brand3d-compact nx-cube-logo" : "brand3d nx-cube-logo"}
      style={{ width: size, height: size }}
      role="img"
      aria-label="NEXORA three-dimensional cube logo"
    >
      <span className="nx-cube" aria-hidden="true">
        <i className="nx-cube-face nx-cube-front">N</i>
        <i className="nx-cube-face nx-cube-back">N</i>
        <i className="nx-cube-face nx-cube-right" />
        <i className="nx-cube-face nx-cube-left" />
        <i className="nx-cube-face nx-cube-top" />
        <i className="nx-cube-face nx-cube-bottom" />
      </span>
    </span>
  );
}
