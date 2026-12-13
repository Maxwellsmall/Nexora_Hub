import { ArrowUp, FolderCheck, Play, Plus } from 'lucide-react'
import React from 'react'
import OverViewProps from '../../../components/dashboard/OverViewProps'
import WeeklyProductivity from '../../../components/dashboard/WeeklyProductivity'
import TaskDistribution from "../../../components/dashboard/TaskDistribution"
import ProjectProgress from '../../../components/dashboard/ProjectProgress'
import TimeDistribution from  "../../../components/dashboard/TimeDistribution"

const Overview = () => {
const data = [
  {
    headText: "Total Project",
    icon: <ArrowUp size={16}/>,
    number: "3",
    footerText: " 1 Completed",
  },
  {
    headText: "Active Project",
    icon: <ArrowUp size={16}/>,
    number: "4",
    footerText: "In active delivery",
  },
  {
    headText: "Completed Tas..",
    icon: <ArrowUp size={16}/>,
    number: "2",
    footerText: "or 10 total tasks",
  },
  {
    headText: "Pending Task",
    icon: <ArrowUp size={16}/>,
    number: "8",
    footerText: "Across Sprint Col..",
  },
  {
    headText: "Total Tracked",
    icon: <ArrowUp size={16}/>,
    number: "17.4h",
    footerText: "2h 45m logged tod..",
  },
  {
    headText: "Compensation Rate",
    icon: <ArrowUp size={16}/>,
    number: "20%",
    footerText: "Goal 6h / day",
  },
]

  return (
    <>
    <div className="bg-slate-900 p-6 my-8 rounded-lg shadow-current w-full">
       <div className="flex w-full items-center justify-between">
        <div className='flex flex-col'>
         <p className='text-slate-400 text-[14px]'>Thursday, December 3, 2026</p>
        <h1 className="text-white font-normal text-[30px]">Good Afternoon, Maxwell</h1>
        <p className='text-slate-400 text-[15px]'>You have <span className="text-white">8</span> open tasks across <span className="text-white">4</span> active projects and <span className="text-white">2h 45m</span> tracked today.</p>
       </div>

       <div className='flex gap-3'>
        <button className='flex gap-1 text-white rounded text-[14px] items-center py-2 px-3 border border-slate-600 cursor-pointer hover:bg-slate-800 transition-colors'>
          <span><Plus size={14}/></span>
          New Task
          </button>
   
    <button className='flex gap-1 text-white rounded text-[14px] items-center py-2 px-3 border border-slate-600 cursor-pointer hover:bg-slate-800 transition-colors'>
          <span><FolderCheck size={14}/></span>
          New Project
          </button>
           <button className='flex gap-1 text-white rounded-lg text-[14px] items-center py-2 px-3 cursor-pointer hover:bg-purple-700 bg-purple-600 transition-colors'>
          <span><Play size={14}/></span>
            Start Timer
          </button>
       </div>
       </div>
    </div>

    <div className='grid grid-cols-6'>
      {data.map((item, id) => (
        <div key={id}>
          <OverViewProps
            headText={item.headText}
            number={item.number}
            footerText={item.footerText}
            icon={item.icon}
          />
        </div>
      ))

      }
    </div>

    <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
      
      <WeeklyProductivity/>
      <TaskDistribution/>
      <ProjectProgress/>
      <TimeDistribution/>

    </div>
    </>
  )
}

export default Overview