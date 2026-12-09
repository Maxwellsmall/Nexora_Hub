import React, { useState } from 'react'
import { ChevronDown, Plus, Search, LayoutDashboard, Grid, Plane, Ellipsis, PlusCircle } from 'lucide-react'
import TasksCard from '../../../components/TasksCard'


const Tasks = () => {
  const [isActive, setIsActive] = useState<["Board", "List", "Completed", "My Tasks"]>([])

  const tasksInfo = [
    subInfo: [
      {
    title: "Backlog 2", 
    innertitle: "jkfjgjgjgjgjg",
    icons: <PlusCircle size={14}/>,
    colorIndicators: "ddddddddd",
    paragraph: "ssssssssssssssssssssssssss",
    bodyText: "ddddddddd",
    footerLText: "sssssssssssssssssssssss",
    footerRText: "ssssssssssssssssssssseeeeee"
      },
       {
    title: "Backlog 2", 
    innertitle: "jkfjgjgjgjgjg",
    icons: <PlusCircle size={14}/>,
    colorIndicators: "ddddddddd",
    paragraph: "ssssssssssssssssssssssssss",
    bodyText: "ddddddddd",
    footerLText: "sssssssssssssssssssssss",
    footerRText: "ssssssssssssssssssssseeeeee"
      },
    ],
  ]
 

  return (
    <>
   <div className='flex w-full items-center justify-between my-8'>
          <div className='flex flex-col justify-center'>
          <h1 className='text-white text-[25px] font-semibold'>Tasks</h1>
          <p className="text-slate-400 text-[15px]">Manage sprint workflows, drag tasks across stages, and track subtasks.</p>
      </div>
      <div className="flex items-center justify-center">
           <button className='flex gap-1 text-white rounded-lg text-[14px] items-center py-2 px-3 cursor-pointer hover:bg-purple-700 bg-purple-600 transition-colors'>
              <span><Plus size={14}/></span>
               New Task
              </button>
      </div>
      </div>
  
      <div className='w-full bg-slate-900 rounded-md flex items-center justify-center gap-2 p-5'>

      <div className={`flex items-center gap-3 
        `}>
              <button
              onClick={() => setIsActive(isActive)} 
              className={`flex gap-1 text-slate-400 rounded-md text-[13px] items-center py-1 px-3 cursor-pointer hover:bg-slate-800 bg-transparent transition-colors
                 ${
            isActive
              ? "bg-blue-600 text-white"
              : "text-slate-400 hover:bg-slate-800 hover:text-white"
          }
              `}>
              <span><Plus size={14}/></span>
               Board
              </button>
                    <button 
                    onClick={() => setIsActive(isActive)}
                    className={`flex gap-1 text-slate-400 rounded-md text-[13px] items-center py-1 px-3 cursor-pointer hover:bg-slate-800 bg-transparent transition-colors
                    ${
            isActive
              ? "bg-red-600 text-white"
              : "text-slate-400 hover:bg-slate-800 hover:text-white"
          }
                    `}>
              <span><Plus size={14}/></span>
               List
              </button>
                    <button className='flex gap-1 text-slate-400 rounded-md text-[13px] items-center py-1 px-3 cursor-pointer hover:bg-slate-800 bg-transparent transition-colors'>
              <span><Plus size={14}/></span>
               My Tasks
              </button>
                    <button className='flex gap-1 text-slate-400 rounded-md text-[13px] items-center py-1 px-3 cursor-pointer hover:bg-slate-800 bg-transparent transition-colors'>
              <span><Plus size={14}/></span>
               Completed
              </button>
      </div>

      <div className='flex gap-2 items-center px-4 py-1.5 rounded-md border border-slate-500'>
          <Search className="text-slate-500" size={17}/>
          <input type="text" placeholder='Search tasks or tags' className='outline-0 w-[180px]'/>
      </div>
      <button className='flex justify-between w-[130px] items-center cursor-pointer px-1 py-1.5 rounded-md border border-slate-500'>
          <span className='text-white text-[14px]'>All Projects</span>
          <ChevronDown className='text-white'/>
      </button>
      <button className='flex w-[130px] justify-between items-center cursor-pointer px-1 py-1.5 rounded-md border border-slate-500'>
          <span className='text-white text-[14px]'>All Priorities</span>
          <ChevronDown className='text-white'/>
      </button>
      </div>

      <div className="overflow-x-scroll flex items-center justify-evenly">
          {tasksInfo.map((item, id) => (
            <div className='' key={id}>
              <TasksCard 
                title: {item.title},
                innertitle: {item.innerTitle},
                icons: {item.icons},
                colorIndicators: {item.colorIndicators},
                paragraph: {item.paragraph},
                bodyText: {item.bodyText},
                footerLText: {item.footerLText},
                footerRText: {item.footerRText}
                  
              />
            </div>
          ))}
      </div>
  
    </>
  )
}

export default Tasks