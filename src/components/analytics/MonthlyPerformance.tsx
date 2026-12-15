
import React from 'react'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

const data = [
  {
    month: "Jul",
    created: 108,
    completed: 10
  },
  {
    month: "Aug",
    created: 102,
    completed: 12
  },
  {
    month: "Sep",
    created: 118,
    completed: 10
  },
  
  {
    month: "Oct",
    created: 100,
    completed: 4
  },
  {
    month: "Nov",
    created: 128,
    completed: 13
  },
  {
    month: "Dec",
    created: 101,
    completed: 5
  },
  
]

const MonthlyPerformance = () => {
  return (
    <div className="bg-[#191923] border border-slate-800 rounded-xl p-5 w-full min-w-0">

      <h2 className="text-white font-semibold">
        Monthly Performance
      </h2>

      <p className="text-slate-400 text-sm mb-5">
       6-month output comparison

      </p>

      <div className="w-full min-w-0">

        <ResponsiveContainer
          width="100%"
          height={260}
          debounce={100}
        >

          <BarChart
            data={data}
            // margin={{
            //   top: 5,
            //   right: 10,
            //   left: 0,
            //   bottom: 5
            // }}
          >

            <CartesianGrid
            strokeDasharray="3 3"
              stroke="#30303c"
              vertical={false}
            />

            <XAxis
              dataKey="month"
             stroke="#64748b"
                tickLine={false}
                axisLine={false}
            />

            <YAxis
                stroke="#64748b"
            tickLine={false}
            axisLine={false}
            
            />

            <Tooltip
            
            
            />

            
          <Bar
            dataKey="created"
            fill="#6366f1"
            radius={[5, 5, 0, 0]}
          />

          <Bar
            dataKey="completed"
            fill="#8b5cf6"
            radius={[5, 5, 0, 0]}
          />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  )
}

export default MonthlyPerformance
