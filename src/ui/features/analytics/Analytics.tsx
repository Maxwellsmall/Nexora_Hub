import React from 'react'
import { ArrowUp, FolderCheck, Play, Plus } from 'lucide-react'
import AnalyticsProps from "../../../components/analytics/Analytics"
import DailyActivity from '../../../components/analytics/DailyActivity'
import TaskCompleted from '../../../components/analytics/TasksCompleted'
import MonthlyPerformance from "../../../components/analytics/MonthlyPerformance"
import ProjectTimeDistribution from '../../../components/analytics/ProjectTimeDistribution'
import TaskCompletion from '../../../components/analytics/TaskCompletion'


const Analytics = () => {
const data = [
  {
    headText: "Active Goals",
    number: "13.8h",
  },
  {
    headText: "Average Progress",
    number: "2",
  },
  {
    headText: "Milestones Completed",
    number: "20%",
  },
  {
    headText: "Goals Achieved",
    number: "1",
  },
   {
    headText: "Goals Achieved",
    number: "44%",
  },
  
]

  return (
    <>
          <div className='flex w-full items-center justify-between my-8'>
                <div className='flex flex-col justify-center'>
                <h1 className='text-white text-[25px] font-semibold'>Analytics & Performance</h1>
                <p className="text-slate-400 text-[15px]">Track task velocity, time allocation, and project delivery across date ranges.</p>
            </div>
            <div className="flex items-center justify-center">
                 <button className='flex gap-1 text-white rounded-lg text-[14px] items-center py-2 px-3 cursor-pointer hover:bg-purple-700 bg-purple-600 transition-colors'>
                    <span><Plus size={14}/></span>
                     New Goals
                    </button>
            </div>
            </div>

             <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
                    gap: "12px",
                    width: "100%"
                }}
                >
                {data.map((item, id) => (
                    <AnalyticsProps
                    key={id}
                    headText={item.headText}
                    number={item.number}
                    />
                ))}
            </div>

             <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 my-5'>
                  
                  <DailyActivity/>
                  <TaskCompleted/>
                  <MonthlyPerformance/>
                  <ProjectTimeDistribution/>
            
                </div>
                <div>
                  <TaskCompletion/>
                </div>
    </>
  )
}

export default Analytics