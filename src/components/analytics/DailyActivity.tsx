
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { day: "Mon", hours: 2 },
  { day: "Tue", hours: 2 },
  { day: "Wed", hours: 3 },
  { day: "Thu", hours: 0 },
  { day: "Fri", hours: 0 },
  { day: "Sat", hours: 0 },
  { day: "Sun", hours: 0 },
];

const DailyActivity = () => {
  return (
    <div className="bg-[#191923] border border-slate-800 rounded-xl p-5 w-full">

      <h2 className="text-white font-semibold">
Daily Activity & Focus Hours
      </h2>

      <p className="text-slate-400 text-sm mb-5">
Tracked hours per day across the selected window

      </p>

      <div className="w-full h-[220px]">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <CartesianGrid
              stroke="#30303c"
              vertical={false}
            />

            <XAxis
              dataKey="day"
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value}h`}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#191923",
                border: "1px solid #334155",
                borderRadius: "8px",
                color: "#fff"
              }}
            />

            <Line
              type="monotone"
              dataKey="hours"
              stroke="#9333ea"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 5 }}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default DailyActivity;
