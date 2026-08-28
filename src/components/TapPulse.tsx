/**
 * Decorative NFC "tap" motif: concentric rings pulsing outward from a
 * solid dot, echoing the near-field signal customers trigger with a tap.
 */
export default function TapPulse({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex h-16 w-16 items-center justify-center ${className}`}
    >
      <span className="absolute h-16 w-16 rounded-full border-2 border-blue/50 animate-pulse-ring" />
      <span
        className="absolute h-16 w-16 rounded-full border-2 border-blue/50 animate-pulse-ring"
        style={{ animationDelay: "0.8s" }}
      />
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-blue shadow-lg shadow-blue/30">
        <span className="h-2.5 w-2.5 rounded-full bg-paper" />
      </span>
    </div>
  );
}
