import React from 'react'
import { ArrowUp, FolderCheck, Play, Plus } from 'lucide-react'
import MilestonesProps from "../../../components/milestones/MilestoneProps" 
import { ChevronDown, Search, LayoutDashboard, Grid, Plane, Ellipsis } from 'lucide-react'


const Milestone = () => {
const data = [
  {
    headText: "Active Goals",
    number: "3",
  },
  {
    headText: "Average Progress",
    number: "44%",
  },
  {
    headText: "Milestones Completed",
    number: "5/12",
  },
  {
    headText: "Goals Achieved",
    number: "0",
  },
  
]

  return (
    <>

         <div className='flex w-full items-center justify-between my-8'>
                <div className='flex flex-col justify-center'>
                <h1 className='text-white text-[25px] font-semibold'>Goals & Milestones</h1>
                <p className="text-slate-400 text-[15px]">Track long-horizon engineering, career, and focus objectives.</p>
            </div>
            <div className="flex items-center justify-center">
                 <button className='flex gap-1 text-white rounded-lg text-[14px] items-center py-2 px-3 cursor-pointer hover:bg-purple-700 bg-purple-600 transition-colors'>
                    <span><Plus size={14}/></span>
                     New Goals
                    </button>
            </div>
            </div>

    

         <div className='grid grid-cols-4'>
      {data.map((item, id) => (
        <div key={id}>
          <MilestonesProps
            headText={item.headText}
            number={item.number}
            
          />
        </div>
      ))

      }
    </div> 

      <div className='w-full bg-slate-900 rounded-md flex my-7 items-center justify-start gap-3 p-5'>
    <button className='flex gap-2 items-center cursor-pointer px-2 py-1.5 rounded-md border border-slate-500'>
        <span className='text-white text-[14px]'>All Categories</span>
        <ChevronDown className='text-white'/>
    </button>
    <button className='flex gap-2 items-center cursor-pointer px-2 py-1.5 rounded-md border border-slate-500'>
        <span className='text-white text-[14px]'>All Statuses</span>
        <ChevronDown className='text-white'/>
    </button>
    
    </div>

    </>
  )
}

export default Milestone