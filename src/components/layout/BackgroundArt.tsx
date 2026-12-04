/**
 * Site-wide decorative background: faint hexagonal "radar chart" lines that slowly float.
 * Fixed to the viewport, sits above section backgrounds but never blocks clicks (pointer-events: none).
 * Pure CSS animation, so it can stay a server component.
 */
function Radar({ className }: { className: string }) {
  return (
    <svg className={`bg-art-radar ${className}`} viewBox="-240 -240 480 480" aria-hidden focusable="false">
      <g className="bg-art-rings">
        <polygon points="0,-200 173.2,-100 173.2,100 0,200 -173.2,100 -173.2,-100" />
        <polygon points="0,-150 129.9,-75 129.9,75 0,150 -129.9,75 -129.9,-75" />
        <polygon points="0,-100 86.6,-50 86.6,50 0,100 -86.6,50 -86.6,-50" />
        <polygon points="0,-50 43.3,-25 43.3,25 0,50 -43.3,25 -43.3,-25" />
        <line x1="0" y1="0" x2="0" y2="-200" />
        <line x1="0" y1="0" x2="173.2" y2="-100" />
        <line x1="0" y1="0" x2="173.2" y2="100" />
        <line x1="0" y1="0" x2="0" y2="200" />
        <line x1="0" y1="0" x2="-173.2" y2="100" />
        <line x1="0" y1="0" x2="-173.2" y2="-100" />
      </g>
      <polygon className="bg-art-fill" points="0,-180 155.9,-90 155.9,90 0,180 -155.9,90 -155.9,-90" />
    </svg>
  );
}

export default function BackgroundArt() {
  return (
    <div className="bg-art" aria-hidden>
      <Radar className="bg-art-a" />
      <Radar className="bg-art-b" />
    </div>
  );
}
