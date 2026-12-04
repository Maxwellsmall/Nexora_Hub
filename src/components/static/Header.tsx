import { Bell, Plus, Search } from 'lucide-react'
import React from 'react'

const Header = () => {
  return (
   <>
    <div className='w-full bg-slate-900 p-6 flex items-center justify-between'>
        <div className='flex items-center justify-center'>
          <span className='text-slate-400'>workspace / </span>
          <span className='text-white font-semibold text-[15px]'> Overview</span>
        </div>

        <div className='flex items-center gap-2'>
          <p className='text-slate-400 text-[15px]'>Fri, Dec 4, 2024</p>
          <div className='flex items-center gap-2 px-4 rounded-md border border-slate-600 py-1'>
            <Search className='text-slate-500 hover:text-white' size={15}/>
            <button className='text-slate-500 cursor-pointer hover:text-white text-[14px] font-normal'>search workspace</button>
          </div>
           <button className='flex gap-1 text-white rounded-lg text-[14px] items-center py-2 px-3 cursor-pointer hover:bg-purple-700 bg-purple-600 transition-colors'>
                    <span><Plus size={14}/></span>
                      Quick Create
            </button>
            <button className='relative border border-slate-800 rounded-md py-2 px-2'>
              <Bell className='text-slate-500' size={20}/>
              <span className='absolute top-[-4px] text-white bg-purple-500 text-[10px] rounded-full px-1'>3</span>
            </button>

            <div className='flex border px-2 py-1.5 gap-2 border-slate-700 items-center rounded-md'>
              <span className='py-3 px-3 rounded-full bg-slate-600'></span>
              <span className='text-slate-400 text-[13px]'>Maxwell</span>
            </div>
        </div>
    </div>
   </>
  )
}

export default Header