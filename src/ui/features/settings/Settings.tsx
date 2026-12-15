import React from 'react'

const Settings = () => {
  return (
    <>
    <div className='w-full my-4 flex justify-center flex-col'>
      <h1 className='text-white font-bold text-[25px]'>Settings</h1>
      <p className='text-slate-400'>
        Manage your personal profile, appearance, notifications, and local browser data.
      </p>


    </div>
    <div className='min-w-[500px] gap-3 items-center flex mt-7 bg-slate-600 rounded-md  px-4 py-4'>
      <button className='cursor-pointer hover:text-white text-slate-400'>
        Profile
      </button>
      <button className='cursor-pointer hover:text-white text-slate-400'>
        Appearance
      </button>
      <button className='cursor-pointer hover:text-white text-slate-400'>
       Notifications
      </button>
      <button className='cursor-pointer hover:text-white text-slate-400'>
        Workspace
      </button>
      <button className='cursor-pointer hover:text-white text-slate-400'>
       Data Management
      </button>
    </div>
    </>
  )
}

export default Settings