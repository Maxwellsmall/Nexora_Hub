
import React from 'react'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

const data = [
  { date: "Dec 1", tasks: 0 },
  { date: "Dec 2", tasks: 2 },
  { date: "Dec 3", tasks: 0 },
  { date: "Dec 4", tasks: 0 },
  { date: "Dec 5", tasks: 0 },
  { date: "Dec 6", tasks: 0 },
  { date: "Dec 7", tasks: 0 },
  { date: "Dec 8", tasks: 0 },
  { date: "Dec 9", tasks: 0 },
  { date: "Dec 10", tasks: 0 },
  { date: "Dec 11", tasks: 0 },
  { date: "Dec 12", tasks: 0 },
  { date: "Dec 13", tasks: 0 },
]

const TasksCompleted = () => {
  return (
    <div className="bg-[#191923] border border-slate-800 rounded-xl p-5 w-full min-w-0">

      <h2 className="text-white font-semibold">
        Tasks Completed Over Time
      </h2>

      <p className="text-slate-400 text-sm mb-5">
        Daily completed deliverables within range
      </p>

      {/* Responsive chart container */}
      <div className="w-full min-w-0">

        <ResponsiveContainer
          width="100%"
          height={260}
          debounce={100}
        >

          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 10,
              left: 0,
              bottom: 5
            }}
          >

            <CartesianGrid
              stroke="#30303c"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
              interval={1}
            />

            <YAxis
              domain={[0, 3]}
              allowDecimals={false}
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: "#191923",
                border: "1px solid #30303c",
                borderRadius: "8px",
                color: "#fff"
              }}
            />

            <Line
              type="linear"
              dataKey="tasks"
              stroke="#10b981"
              strokeWidth={2}
              dot={{
                fill: "#10b981",
                stroke: "#10b981",
                r: 3
              }}
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  )
}

export default TasksCompleted
