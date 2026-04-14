import { StatCard } from "@/components/core/cards/StateCards";


const stats = [
  { label: "Total Sales", value: "$4,876", change: 0.1, color: "teal" as const },
  { label: "Total Orders", value: "1M", change: -0.1, color: "yellow" as const },
  { label: "Total Customers", value: "50,000", change: 0.1, color: "orange" as const },
  { label: "Shipping Delays", value: "500", change: -0.1, color: "pink" as const },
  { label: "Refund Requests", value: "4,876", change: 0.1, color: "blue" as const },
  { label: "Stock Products", value: "4,876", change: -0.1, color: "amber" as const },
  { label: "Abandoned Carts", value: "4,876", change: 0.1, color: "green" as const },
  { label: "Payment Failures", value: "4,876", change: -0.1, color: "sky" as const },
];

const orderStatuses = [
  { label: "New Shipment", count: 60, color: "#14b8a6" },
  { label: "Processing", count: 24, color: "#3b82f6" },
  { label: "Delivered", count: 14, color: "#eab308" },
  { label: "Cancelled", count: 5, color: "#ef4444" },
  { label: "Failed Delivery", count: 10, color: "#f97316" },
  { label: "Pending Shipments", count: 6, color: "#8b5cf6" },
  { label: "Returned", count: 16, color: "#dc2626" },
  { label: "Refunded", count: 18, color: "#0f766e" },
  { label: "Scheduled", count: 22, color: "#64748b" },
];

const topCountries = [
  { name: "Canada", flag: "🇨🇧", value: "2400k", positive: true },
  { name: "Korean", flag: "🇰🇷", value: "200k", positive: false },
  { name: "France", flag: "🇫🇷", value: "300k", positive: false },
  { name: "Germany", flag: "🇩🇪", value: "1100k", positive: true },
];

const total = orderStatuses.reduce((s, o) => s + o.count, 0);

// Simple SVG Pie chart
function PieChart() {
  const cx = 100, cy = 100, r = 85;
  const slices = orderStatuses.reduce<(typeof orderStatuses[number] & { d: string })[]>((acc, o, index) => {
    const cumulativeBefore = orderStatuses.slice(0, index).reduce((sum, item) => sum + item.count, 0);
    const startAngle = (cumulativeBefore / total) * 2 * Math.PI - Math.PI / 2;
    const cumulativeAfter = cumulativeBefore + o.count;
    const endAngle = (cumulativeAfter / total) * 2 * Math.PI - Math.PI / 2;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const large = o.count / total > 0.5 ? 1 : 0;
    return [...acc, { ...o, d: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z` }];
  }, []);

  return (
    <svg viewBox="0 0 200 200" className="w-48 h-48 xl:w-56 xl:h-56 drop-shadow-lg">
      {slices.map((s, i) => (
        <path key={i} d={s?.d} fill={s.color} stroke="white" strokeWidth="1.5" className="hover:opacity-90 transition-opacity cursor-pointer" />
      ))}
    </svg>
  );
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-0.5">Welcome back, John! Here&#39;s what&#39;s happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Order Status */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h2 className="text-base font-bold text-gray-800 mb-5">Order Status</h2>
          <div className="flex items-center gap-6">
            <div className="space-y-2.5 flex-1 min-w-0">
              {orderStatuses.map((o) => (
                <div key={o.label} className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: o.color }} />
                  <span className="text-sm text-gray-600 flex-1 truncate">{o.label}</span>
                  <span className="text-sm font-semibold text-gray-800 tabular-nums">{o.count}</span>
                </div>
              ))}
            </div>
            <div className="shrink-0">
              <PieChart />
            </div>
          </div>
        </div>

        {/* Top Countries */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <div className="mb-1">
            <h2 className="text-base font-bold text-gray-800">Top Countries By Sales</h2>
            <p className="text-xs text-gray-400 mt-0.5">Total Sale 300M</p>
          </div>
          <div className="mt-5 space-y-5">
            {topCountries.map((c) => (
              <div key={c.name} className="flex items-center gap-4">
                <span className="text-2xl">{c.flag}</span>
                <span className="text-sm font-medium text-gray-700 flex-1">{c.name}</span>
                {/* Mini sparkline */}
                <svg viewBox="0 0 80 30" className="w-20 h-7 shrink-0">
                  {c.positive ? (
                    <polyline
                      points="0,25 20,15 40,18 60,8 80,5"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <polyline
                      points="0,5 20,10 40,8 60,18 80,22"
                      fill="none"
                      stroke="#ef4444"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  )}
                </svg>
                <span className="text-sm font-bold text-gray-800 tabular-nums w-14 text-right">{c.value}</span>
              </div>
            ))}
          </div>

          {/* Recent activity placeholder */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Recent Activity</h3>
            <div className="space-y-2">
              {["New order #1042 placed", "Refund approved for #1039", "Stock alert: Product A"].map((act, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                  {act}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}