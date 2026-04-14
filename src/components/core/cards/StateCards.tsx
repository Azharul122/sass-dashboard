import clsx from "clsx";
import { TrendingUp, TrendingDown } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string;
  change: number;
  color: "teal" | "yellow" | "orange" | "pink" | "blue" | "amber" | "green" | "sky";
}

const colorMap = {
  teal:   "bg-teal-50 border-teal-100",
  yellow: "bg-yellow-50 border-yellow-100",
  orange: "bg-orange-50 border-orange-100",
  pink:   "bg-pink-50 border-pink-100",
  blue:   "bg-blue-50 border-blue-100",
  amber:  "bg-amber-50 border-amber-100",
  green:  "bg-green-50 border-green-100",
  sky:    "bg-sky-50 border-sky-100",
};

export function StatCard({ label, value, change, color }: StatCardProps) {
  const positive = change >= 0;
  return (
    <div className={clsx("rounded-2xl border p-5 flex flex-col gap-3", colorMap[color])}>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <div className="flex items-end justify-between gap-2">
        <p className="text-3xl font-bold text-gray-800 tracking-tight">{value}</p>
        <span
          className={clsx(
            "flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full mb-0.5",
            positive
              ? "bg-emerald-100 text-emerald-700"
              : "bg-red-100 text-red-600"
          )}
        >
          {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(change)}%
        </span>
      </div>
    </div>
  );
}