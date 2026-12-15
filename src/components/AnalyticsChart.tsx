import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend
} from 'recharts';

const DATA = [
  { day: 'Пн', events: 24 },
  { day: 'Вт', events: 41 },
  { day: 'Ср', events: 35 },
  { day: 'Чт', events: 58 },
  { day: 'Пт', events: 65 },
  { day: 'Сб', events: 49 },
  { day: 'Нд', events: 74 }
];

export function AnalyticsChart() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      <h2 className="text-lg font-semibold text-white mb-4">Активність подій за тиждень</h2>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="day" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" domain={[0, 80]} />
            <Tooltip
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="events"
              name="Активність подій за тиждень"
              stroke="#3b82f6"
              strokeWidth={2.5}
              dot={{ r: 4, fill: '#3b82f6' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
