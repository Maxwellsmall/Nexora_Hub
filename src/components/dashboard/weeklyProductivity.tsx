import React from 'react'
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

    {day: "Mon", hours: 2},
    {day: "Tue", hours: 3},
    {day: "Wed", hours: 4},
    {day: "Thu", hours: 2},
    {day: "Fri", hours: 7},
    {day: "Sat", hours: 5},
    {day: "Sun", hours: 6},
]




const weeklyProductivity = () => {
  return (
    <div className="bg-[#191923] border border-slate-800 rounded-xl p-5">

    <h2 className='text-white font-semibold'>
        Weekly Productivity
    </h2>

    <p className='text-slate-400 text-sm mb-5'>
        Tracked focus hours over the past 7 days
    </p>

    <div className='w-full h-220px'>
        <ResponsiveContainer width="100%" height="100%">

            <LineChart data={data}>


                <CartesianGrid
                     stroke="#30303c"
                     vertical={false}
                />

                <XAxis
                dataKey="day"
                stroke='#64748b'
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}h`}
                />

                <YAxis
                stroke="#64748b"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}h`}
                />

                <Tooltip/>

                <Line
                type="monotone"
                dataKey="hours"
                stroke="#9333ea"
                strokeWidth={3}
                dot={false}
                />


            </LineChart>

        </ResponsiveContainer>

    </div>

    </div>
  )
}

export default weeklyProductivity