import React from 'react'

const TaskCompletion = () => {
  const data = [
    {
      levels: "Urgent",
      count: 2
    },
  ]

  return (
    <div className="bg-[#191923] border border-slate-800 rounded-xl p-5 w-full">

      <div className="flex justify-between items-center mb-5">

        <div>
          <h2 className="text-white font-semibold">
            Task Completion by Priority
          </h2>

          <p className="text-slate-400 text-sm">
            pen vs. completed workload across priority tiers Urgent

          </p>
        </div>

      </div>


    </div>


  )
}

export default TaskCompletion