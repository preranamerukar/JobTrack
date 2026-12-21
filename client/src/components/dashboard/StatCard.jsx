// Colour classes per card colour.
// Tailwind only creates the classes it can find written out in full in the code,
// so each colour is spelled out here instead of being built from a string.
const COLOR_STYLES = {
  indigo: 'bg-indigo-50 text-indigo-600',
  blue: 'bg-blue-50 text-blue-600',
  amber: 'bg-amber-50 text-amber-600',
  green: 'bg-green-50 text-green-600',
};

// One statistic card: a coloured icon, a label and a big number.
// Props:
//   label   - text such as "Total Applications"
//   value   - the number to show
//   icon    - a lucide-react icon component (passed without angle brackets)
//   color   - 'indigo' | 'blue' | 'amber' | 'green'
//   loading - true while the data is still being fetched
export default function StatCard({ label, value, icon: Icon, color = 'indigo', loading = false }) {
  const iconStyles = COLOR_STYLES[color] || COLOR_STYLES.indigo;

  return (
    <div className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-200">
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${iconStyles}`}
        aria-hidden="true"
      >
        {Icon && <Icon className="h-6 w-6" />}
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-gray-500">{label}</p>
        {loading ? (
          // A grey placeholder bar, so the card keeps its height while loading
          <div className="mt-1 h-8 w-12 animate-pulse rounded bg-gray-200" aria-label="Loading" />
        ) : (
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        )}
      </div>
    </div>
  );
}