import React from 'react'

const Overview = () => {
  return (
    <div className="bg-slate-900 p-8 my-8 rounded-lg shadow-current w-full">
        <p className='text-slate-400'>Thursday, December 3, 2026</p>
        <h1 className="text-white font-normal text-[30px]">Good Afternoon, Maxwell</h1>
        <p className='text-slate-400'>You have <span className="text-white">8</span> open tasks across <span className="text-white">4</span> active projects and <span className="text-white">2h 45m</span> tracked today.</p>
    </div>
  )
}

export default Overview