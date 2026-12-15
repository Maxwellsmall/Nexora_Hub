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
    <div className='w-[550px] gap-3 items-center justify-center flex mt-7 bg-slate-800 rounded-md  px-4 py-4'>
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

    <div className='flex flex-col justify-center bg-slate-900 rounded-[12px] mt-7 px-5 py-5'>
      <div className='flex items-center gap-3'>
          <div className='py-7 px-7 rounded-full bg-red-500'></div>
          <div className='flex flex-col justify-center'>
            <h2 className="text-white font-bold text-[18px]">Maxwell Edunfunke</h2>
            <p className='text-slate-400 text-[12px]'>
              Principal Product Engineer
            </p>

          </div>
      </div>
      <form>
          <div className='flex items-center my-4 gap-5'>
                <div className="flex flex-col justify-center">
              <label htmlFor="Fulltime" className='text-white text-[14px]'>Fulltime</label>
              <input type="text" className="w-[400px] rounded-md outline-0 bg-slate-800/70 py-2 px-2" />
            </div>

            <div className="flex flex-col justify-center">
              <label htmlFor="Role/Time" className='text-white text-[14px]'>Role/Time</label>
              <input type="text" className="w-[400px] rounded-md outline-0 bg-slate-800/70 py-2 px-2" />
            </div>

          </div>

          <div className='flex items-center my-4 gap-5'>
                <div className="flex flex-col justify-center">
              <label htmlFor="email" className='text-white text-[14px]'>Email Address</label>
              <input type="email" className="w-[400px] rounded-md outline-0 bg-slate-800/70 py-2 px-2" />
            </div>

            <div className="flex flex-col justify-center">
              <label htmlFor="timezone" className='text-white text-[14px]'>Timezone</label>
              <input type="text" className="w-[400px] rounded-md outline-0 bg-slate-800/70 py-2 px-2" />
            </div>

          </div>
               <label htmlFor="bio" className='text-white text-[14px]'>Bio</label>
              <textarea type="text" className="w-[400px] rounded-md outline-0 bg-slate-800/70 py-2 px-2"></textArea>
      </form>
    </div>
    </>
  )
}

export default Settings