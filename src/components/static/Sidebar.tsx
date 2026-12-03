import React from 'react'

const Sidebar = () => {

  const navList = [
    "Overview",
    "My Projects",
    "Tasks",
    "Calender",
    "Goals & Milestone",
    "Time Tracking",
    "Notes & Documentation",
    "Team Workspace",
    "Analytics",
    "Settings"


  ]

  return (
    <>
    <div className='bg-slate-900 fixed top-0 w-[20%] h-screen'>
      <div className='flex flex-col w-full items-center justify-center'>
        <div className='w-full items-start justify-start px-3 py-4'>
          <h1 className='text-white font-bold '>NEXORA Hub</h1>
        </div>
          <nav className="w-full flex items-center justify-center">
            <ul className='flex flex-col w-full items-start px-3 space-y-5 justify-center'>
              {navList.map((item, id) => (
                <div key={id}>
                    <li className='text-slate-400 font-normal hover:bg-red-500'>{item}</li>
                </div>
              ))}
            </ul>
          </nav>
      </div>

    </div>
    </>
  )
}

export default Sidebar