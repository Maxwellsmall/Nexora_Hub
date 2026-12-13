
import React from 'react'

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from 'recharts'


const data = [
  {
    project: "Meridian Treasury Portal",
    hours: 4.8,
    color: "#0ea5e9"
  },
  {
    project: "Prism Design System v3",
    hours: 4.8,
    color: "#8b5cf6"
  },
  {
    project: "Vanguard Edge Compute Mesh",
    hours: 3.5,
    color: "#9333ea"
  },
  {
    project: "NexCLI Local Dev Runner",
    hours: 3,
    color: "#10b981"
  },
  {
    project: "Semantic Codebase Indexer",
    hours: 1.8,
    color: "#f59e0b"
  }
]


const TimeDistribution = () => {

  return (
    <div className="bg-[#191923] border border-slate-800 rounded-xl p-5 w-full">

      <div className="flex justify-between items-center mb-5">

        <div>
          <h2 className="text-white font-semibold">
            Time Distribution
          </h2>

          <p className="text-slate-400 text-sm">
            Tracked hours allocated per project
          </p>
        </div>

        <span className="text-purple-400 text-sm cursor-pointer">
          Time Logs
        </span>

      </div>


      <div className="flex flex-col sm:flex-row items-center gap-3">

        <div className="w-full sm:w-1/2 h-[230px]">

          <ResponsiveContainer width="100%" height="100%">

            <PieChart>

              <Pie
                data={data}
                dataKey="hours"
                nameKey="project"
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={3}
                stroke="none"
              >

                {data.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                  />
                ))}

              </Pie>

              <Tooltip
                formatter={(value) => [`${value}h`, "Hours"]}
                contentStyle={{
                  backgroundColor: "#191923",
                  border: "1px solid #30303c",
                  borderRadius: "8px",
                  color: "#fff"
                }}
              />

            </PieChart>

          </ResponsiveContainer>

        </div>


        <div className="w-full sm:w-1/2 flex flex-col gap-3">

          {data.map((item, index) => (

            <div
              key={index}
              className="flex items-center justify-between gap-2"
            >

              <div className="flex items-center gap-2 min-w-0">

                <span
                  className="w-2.5 h-2.5 rounded-sm shrink-0"
                  style={{ backgroundColor: item.color }}
                />

                <span className="text-slate-300 text-xs truncate">
                  {item.project}
                </span>

              </div>

              <span className="text-slate-400 text-xs shrink-0">
                {item.hours}h
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default TimeDistribution
