import { Building2, Gauge, Headset, Zap } from "lucide-react";

const stats = [
  { value: "16+", label: "banks and NBFCs to compare", icon: Building2, count: true },
  { value: "70%", label: "of in-hand salary counted for EMIs", icon: Gauge, count: true },
  { value: "1", label: "expert guiding you end to end", icon: Headset },
  { value: "Fast", label: "guided digital application", icon: Zap }
];

export default function StatStrip() {
  return (
    <section className="stat-strip" aria-label="V2F service highlights">
      {stats.map(({ value, label, icon: StatIcon, count }) => (
        <div key={label}>
          <span className="stat-icon"><StatIcon size={20} aria-hidden="true" /></span>
          <strong data-count={count ? "" : undefined}>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </section>
  );
}
