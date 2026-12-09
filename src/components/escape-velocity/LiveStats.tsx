import { escapeVelocityMetrics } from "@/data/escape-velocity";

function formatEuro(value: number) {
  return `€ ${value.toLocaleString()}`;
}

function StatValue({ value, suffix }: { value: number | null; suffix?: string }) {
  if (value === null) {
    return <span className="text-lg sm:text-xl text-gray-500">Numbers coming soon</span>;
  }
  return (
    <span>
      {suffix === "eur" ? formatEuro(value) : value.toLocaleString()}
    </span>
  );
}

export default function LiveStats() {
  const { totalRevenue, revenueMonthly, appsLaunched, updated } = escapeVelocityMetrics;
  const allNull =
    totalRevenue === null && revenueMonthly === null && appsLaunched === null;

  return (
    <div>
      {allNull && (
        <p className="text-center text-gray-400 text-sm mb-4">
          Public metrics will go here when Robin updates{" "}
          <code className="text-gray-300">src/data/escape-velocity.ts</code>.
        </p>
      )}
      {updated && (
        <p className="text-center text-gray-500 text-xs mb-4">
          Last updated: {updated}
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-3xl mx-auto">
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 sm:p-6 hover:border-blue-500 transition-colors">
          <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-2">
            <StatValue value={totalRevenue} suffix="eur" />
          </div>
          <div className="text-sm sm:text-base text-gray-400">Total Revenue</div>
        </div>
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 sm:p-6 hover:border-purple-500 transition-colors">
          <div className="text-2xl sm:text-3xl font-bold text-purple-400 mb-2">
            <StatValue value={revenueMonthly} suffix="eur" />
          </div>
          <div className="text-sm sm:text-base text-gray-400">Monthly Recurring Revenue</div>
        </div>
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 sm:p-6 hover:border-pink-500 transition-colors">
          <div className="text-2xl sm:text-3xl font-bold text-pink-400 mb-2">
            <StatValue value={appsLaunched} />
          </div>
          <div className="text-sm sm:text-base text-gray-400">Apps Launched</div>
        </div>
      </div>
    </div>
  );
}