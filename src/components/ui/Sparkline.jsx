/**
 * Sparkline — a tiny inline SVG trend line.
 */
export default function Sparkline({ color = "#ef4444", up = false }) {
  const points = up
    ? "0,20 10,16 20,14 30,10 40,12 50,8 60,5 70,8 80,4 90,6 100,2"
    : "0,4 10,6 20,8 30,5 40,10 50,12 60,14 70,16 80,18 90,16 100,20";

  return (
    <svg width="100" height="24" viewBox="0 0 100 24" className="overflow-visible">
      <polyline fill="none" stroke={color} strokeWidth="1.5" points={points} />
    </svg>
  );
}
