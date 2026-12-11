
import React, { useState } from 'react'
import {
  ChevronDown,
  Plus,
  Search,
  Ellipsis,
  GripVertical
} from 'lucide-react'

const Tasks = () => {

  const [isActive, setIsActive] = useState<
    "Board" | "List" | "Completed" | "My Tasks"
  >("Board")

  const [searchTerm, setSearchTerm] = useState("")

  const boardColumns = [
    {
      id: 1,
      title: "Backlog",
      tasks: [
        {
          id: 1,
          project: "Semantic Codebase Indexer",
          innertitle: "Evaluate Tree-sitter WASM bundle size for browser indexer",
          colorIndicators: "bg-red-500",
          paragraph: "research · wasm",
          bodyText: "Review browser indexing performance.",
          priority: "Low",
          priorityColor: "text-blue-400",
          footerLText: "Today",
          footerRText: "Maxwell"
        },
        {
          id: 2,
          project: "Prism Design System v3",
          innertitle: "Refactor tooltip portal positioning inside scrollable containers",
          colorIndicators: "bg-purple-500",
          paragraph: "ui · bugfix",
          bodyText: "Improve tooltip positioning.",
          priority: "Medium",
          priorityColor: "text-purple-400",
          footerLText: "Dec 9, 2026",
          footerRText: "Maxwell"
        }
      ]
    },

    {
      id: 2,
      title: "To Do",
      tasks: [
        {
          id: 3,
          project: "Prism Design System v3",
          innertitle: "Implement keyboard roving focus in DataGrid primitive",
          colorIndicators: "bg-purple-500",
          paragraph: "accessibility · components",
          bodyText: "Improve keyboard navigation.",
          priority: "High",
          priorityColor: "text-orange-400",
          footerLText: "Dec 4, 2026",
          footerRText: "Maxwell"
        },
        {
          id: 4,
          project: "Vanguard Edge Compute Mesh",
          innertitle: "Write RFC for zero-downtime schema migration guards",
          colorIndicators: "bg-blue-500",
          paragraph: "architecture · rfc",
          bodyText: "Document migration strategy.",
          priority: "Medium",
          priorityColor: "text-purple-400",
          footerLText: "Dec 6, 2026",
          footerRText: "Maxwell"
        },
        {
          id: 5,
          project: "Meridian Treasury Portal",
          innertitle: "Prepare Meridian executive walkthrough deck & release notes",
          colorIndicators: "bg-sky-500",
          paragraph: "client · docs",
          bodyText: "Prepare project documentation.",
          priority: "Medium",
          priorityColor: "text-purple-400",
          footerLText: "Dec 3, 2026",
          footerRText: "Maxwell"
        }
      ]
    },

    {
      id: 3,
      title: "In Progress",
      tasks: [
        {
          id: 6,
          project: "Vanguard Edge Compute Mesh",
          innertitle: "Benchmark regional failover latency under 5K RPS spike",
          colorIndicators: "bg-purple-500",
          paragraph: "performance · edge · load-test",
          bodyText: "Measure regional failover performance.",
          priority: "Urgent",
          priorityColor: "text-red-400",
          footerLText: "Dec 3, 2026",
          footerRText: "Maxwell"
        },
        {
          id: 7,
          project: "NexCLI Local Dev Runner",
          innertitle: "Add watch-mode file debounce and terminal progress bar",
          colorIndicators: "bg-emerald-500",
          paragraph: "cli · dx",
          bodyText: "Improve developer experience.",
          priority: "Medium",
          priorityColor: "text-purple-400",
          footerLText: "Dec 5, 2026",
          footerRText: "Maxwell"
        }
      ]
    },

    {
      id: 4,
      title: "In Review",
      tasks: [
        {
          id: 8,
          project: "Meridian Treasury Portal",
          innertitle: "Finalize reconciliation workflow and review documentation",
          colorIndicators: "bg-sky-500",
          paragraph: "client · finance",
          bodyText: "Review the reconciliation workflow.",
          priority: "High",
          priorityColor: "text-orange-400",
          footerLText: "Dec 7, 2026",
          footerRText: "Maxwell"
        }
      ]
    },

    {
      id: 4,
      title: "Completed",
      tasks: [
        {
          id: 8,
          project: "Meridian Treasury Portal",
          innertitle: "Finalize reconciliation workflow and review documentation",
          colorIndicators: "bg-sky-500",
          paragraph: "client · finance",
          bodyText: "Review the reconciliation workflow.",
          priority: "High",
          priorityColor: "text-orange-400",
          footerLText: "Dec 7, 2026",
          footerRText: "Maxwell"
        }
      ]
    }
  ]

  return (
    <>

      <div className="flex w-full items-center justify-between my-8">

        <div>
          <h1 className="text-white text-[25px] font-semibold">
            Tasks
          </h1>

          <p className="text-slate-400 text-[15px]">
            Manage sprint workflows, drag tasks across stages, and track subtasks.
          </p>
        </div>

        <button className="flex gap-2 text-white rounded-lg text-[14px] items-center py-2 px-3 cursor-pointer bg-purple-600 hover:bg-purple-700 transition-colors">
          <Plus size={15} />
          New Task
        </button>

      </div>


      <div className="w-full bg-slate-900 rounded-md flex flex-wrap items-center justify-between gap-3 p-5">

        <div className="flex items-center gap-2">

          {(["Board", "List", "My Tasks", "Completed"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setIsActive(tab)}
              className={`rounded-md text-[13px] py-2 px-3 transition-colors ${
                isActive === tab
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              {tab}
            </button>
          ))}

        </div>


        <div className="flex items-center gap-3 px-4 py-2 rounded-md border border-slate-500">
          <Search className="text-slate-500" size={17} />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tasks or tags"
            className="outline-none w-[180px] bg-transparent text-white text-sm"
          />
        </div>


        <button className="flex justify-between w-[130px] items-center cursor-pointer px-2 py-2 rounded-md border border-slate-500">
          <span className="text-white text-[14px]">
            All Projects
          </span>
          <ChevronDown className="text-white" size={17} />
        </button>


        <button className="flex w-[130px] justify-between items-center cursor-pointer px-2 py-2 rounded-md border border-slate-500">
          <span className="text-white text-[14px]">
            All Priorities
          </span>
          <ChevronDown className="text-white" size={17} />
        </button>

      </div>


      {isActive === "Board" && (
        <div className="my-6 w-full overflow-x-auto pb-4">

          <div className="flex items-start gap-4 min-w-max">

            {boardColumns.map((column) => {

              const filteredTasks = column.tasks.filter((task) =>
                `${task.project} ${task.innertitle} ${task.paragraph}`
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase())
              )

              return (

                <div
                  key={column.id}
                  className="w-[280px] shrink-0 rounded-lg"
                >

                  <div className="flex items-center justify-between mb-4 px-1">

                    <div className="flex items-center gap-2">

                      <h2 className="text-white font-semibold text-[15px]">
                        {column.title}
                      </h2>

                      <span className="text-slate-400 text-xs bg-slate-800 px-2 py-0.5 rounded-full">
                        {column.tasks.length}
                      </span>

                    </div>

                    <button className="text-slate-400 hover:text-white">
                      <Plus size={18} />
                    </button>

                  </div>


                  <div className="flex flex-col gap-3">

                    {filteredTasks.map((task) => (

                      <div
                        key={task.id}
                        className="bg-[#1c1c28] border border-slate-700/70 rounded-xl p-3 hover:border-slate-500 transition-colors"
                      >

                        <div className="flex items-center justify-between mb-3">

                          <div className="flex items-center gap-2 min-w-0">

                            <span className={`w-2 h-2 rounded-sm shrink-0 ${task.colorIndicators}`} />

                            <span className="text-slate-400 text-[11px] truncate">
                              {task.project}
                            </span>

                          </div>

                          <div className="flex items-center gap-2 text-slate-500 shrink-0">

                            <GripVertical size={15} className="cursor-grab" />

                            <button>
                              <Ellipsis size={17} />
                            </button>

                          </div>

                        </div>


                        <h3 className="text-white text-[14px] font-medium leading-5 mb-2">
                          {task.innertitle}
                        </h3>


                        <p className="text-slate-500 text-[11px] mb-3">
                          {task.paragraph}
                        </p>


                        <div className="border-t border-slate-700/70 pt-3 flex items-center justify-between gap-2">

                          <span className={`text-[12px] font-medium ${task.priorityColor}`}>
                            {task.priority}
                          </span>

                          <span className="text-slate-400 text-[11px]">
                            {task.footerLText}
                          </span>

                        </div>

                      </div>

                    ))}


                    <button className="w-full flex items-center gap-2 justify-center text-slate-500 hover:text-white hover:bg-slate-800/60 rounded-lg py-2 text-sm transition-colors border border-dashed border-slate-700">
                      <Plus size={15} />
                      Add task
                    </button>

                  </div>

                </div>

              )

            })}

          </div>

        </div>
      )}

      {isActive !== "Board" && (
        <div className="my-8 rounded-lg border border-slate-700 bg-slate-900 p-8 text-center">
          <h2 className="text-white font-semibold">
            {isActive}
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            This view is not implemented yet.
          </p>
        </div>
      )}

    </>
  )
}

export default Tasks
