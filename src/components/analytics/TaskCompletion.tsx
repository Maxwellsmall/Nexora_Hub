import React from 'react'
import {
  BarChart,
  Tooltip,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
  Bar
} from 'recharts'

const data = [
  {
    levels: "Urgent",
    completed: 1,
    open: 1
  },
  {
    levels: "High",
    completed: 1,
    open: 2
  },
  {
    levels: "Medium",
    completed: 0,
    open: 4
  },
  {
    levels: "Low",
    completed: 0,
    open: 1
  },
]

const TaskCompletion = () => {

  return (
    <div className="bg-[#191923] border border-slate-800 rounded-xl p-5 w-full">

      <div className="flex justify-between items-center mb-5">

        <div>
          <h2 className="text-white font-semibold">
            Task Completion by Priority
          </h2>

          <p className="text-slate-400 text-sm">
            pen vs. completed workload across priority tiers Urgent

          </p>
        </div>

      </div>

      <div className="w-full">
         <ResponsiveContainer
        width="100%"
        height={260}
        debounce={100}
      >
        
                  <BarChart
                    data={data}
                 
                  >
        

        <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1a5aa3"
              vertical={false}
        />

                    <XAxis
                      dataKey="levels"
                     stroke="#64748b"
                        tickLine={false}
                        axisLine={false}
                    />

                    <YAxis
                      stroke="#22965c"
                      tickLine={false}
                      axisLine={false}
                    />

                    <Tooltip/>

                    <Bar
                      dataKey="completed"
                      fill="#6366f1"
                      radius={[5, 5, 0, 0]}
                    />

                     <Bar
                        dataKey="open"
                        fill="#8b5cf6"
                        radius={[5, 5, 0, 0]}
                    />

  
        </BarChart>                    

      </ResponsiveContainer>
      </div>


    </div>


  )
}

export default TaskCompletion