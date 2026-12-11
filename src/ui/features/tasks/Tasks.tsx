
import TasksCard from '../../../components/TasksCard'
import React, { useState } from 'react'
import {
  ChevronDown,
  Plus,
  Search,
  Ellipsis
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
          innertitle: "Evaluate Tree-sitter WASM bundle size",
          icons: <Ellipsis size={17} />,
          colorIndicators: "bg-red-500",
          paragraph: "research · wasm",
          bodyText: "Review browser indexing performance.",
          footerLText: "Low",
          footerRText: "Today"
        },
        {
          id: 2,
          project: "Prism Design System v3",
          innertitle: "Refactor tooltip portal positioning",
          icons: <Ellipsis size={17} />,
          colorIndicators: "bg-purple-500",
          paragraph: "ui · bugfix",
          bodyText: "Improve tooltip positioning.",
          footerLText: "Medium",
          footerRText: "Dec 9, 2026"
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
          innertitle: "Implement keyboard roving focus",
          icons: <Ellipsis size={17} />,
          colorIndicators: "bg-blue-500",
          paragraph: "accessibility · components",
          bodyText: "Improve keyboard navigation.",
          footerLText: "High",
          footerRText: "Dec 4, 2026"
        },
          {
          id: 10,
          project: "Prism Design System v3",
          innertitle: "Implement keyboard roving focus",
          icons: <Ellipsis size={17} />,
          colorIndicators: "bg-blue-500",
          paragraph: "accessibility · components",
          bodyText: "Improve keyboard navigation.",
          footerLText: "High",
          footerRText: "Dec 4, 2026"
        },
          {
          id: 9,
          project: "Prism Design System v3",
          innertitle: "Implement keyboard roving focus",
          icons: <Ellipsis size={17} />,
          colorIndicators: "bg-blue-500",
          paragraph: "accessibility · components",
          bodyText: "Improve keyboard navigation.",
          footerLText: "High",
          footerRText: "Dec 4, 2026"
        }
      ]
    },
    {
      id: 3,
      title: "In Progress",
      tasks: [
        {
          id: 4,
          project: "Vanguard Edge Compute Mesh",
          innertitle: "Benchmark regional failover latency",
          icons: <Ellipsis size={17} />,
          colorIndicators: "bg-purple-500",
          paragraph: "performance · edge · load-test",
          bodyText: "Measure regional failover performance.",
          footerLText: "Urgent",
          footerRText: "Dec 3, 2026"
        },
        {
          id: 5,
          project: "NexCLI Local Dev Runner",
          innertitle: "Add watch-mode file debounce",
          icons: <Ellipsis size={17} />,
          colorIndicators: "bg-green-500",
          paragraph: "cli · dx",
          bodyText: "Improve developer experience.",
          footerLText: "Medium",
          footerRText: "Dec 5, 2026"
        }
      ]
    },
    {
      id: 8,
      title: "Completed",
      tasks: [
        {
          id: 6,
          project: "Meridian Treasury Portal",
          innertitle: "Finalize reconciliation workflow",
          icons: <Ellipsis size={17} />,
          colorIndicators: "bg-sky-500",
          paragraph: "client · finance",
          bodyText: "Review the reconciliation workflow.",
          footerLText: "High",
          footerRText: "Dec 7, 2026"
        }
      ]
    },
     {
      id: 1,
      title: "Backlog",
      tasks: [
        {
          id: 11,
          project: "Semantic Codebase Indexer",
          innertitle: "Evaluate Tree-sitter WASM bundle size",
          icons: <Ellipsis size={17} />,
          colorIndicators: "bg-red-500",
          paragraph: "research · wasm",
          bodyText: "Review browser indexing performance.",
          footerLText: "Low",
          footerRText: "Today"
        },
        {
          id: 12,
          project: "Prism Design System v3",
          innertitle: "Refactor tooltip portal positioning",
          icons: <Ellipsis size={17} />,
          colorIndicators: "bg-purple-500",
          paragraph: "ui · bugfix",
          bodyText: "Improve tooltip positioning.",
          footerLText: "Medium",
          footerRText: "Dec 9, 2026"
        }
      ]
    },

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



      {isActive === "Board" ? (

        <div className="my-6 overflow-x-auto">

          <div className="flex items-start gap-5 min-w-max pb-4">

            {boardColumns.map((column) => {

              const filteredTasks = column.tasks.filter((task) => {

                const search = searchTerm.toLowerCase()

                return (
                  task.project.toLowerCase().includes(search) ||
                  task.innertitle.toLowerCase().includes(search) ||
                  task.paragraph.toLowerCase().includes(search) ||
                  task.bodyText.toLowerCase().includes(search)
                )

              })

              return (

                <div
                  key={column.id}
                  className="w-[280px] shrink-0 flex flex-col gap-4"
                >


                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-2">

                      <h3 className="text-white font-medium text-[14px]">
                        {column.title}
                      </h3>

                      <span className="text-slate-500 text-xs">
                        {filteredTasks.length}
                      </span>

                    </div>

                    <button className="text-slate-500 hover:text-white">
                      <Plus size={17} />
                    </button>

                  </div>



                  <div className="flex flex-col gap-3">

                    {filteredTasks.map((task) => (

                      <TasksCard
                        key={task.id}
                        title={task.project}
                        innertitle={task.innertitle}
                        icons={task.icons}
                        colorIndicators={task.colorIndicators}
                        paragraph={task.paragraph}
                        bodyText={task.bodyText}
                        footerLText={task.footerLText}
                        footerRText={task.footerRText}
                      />

                    ))}

                    {filteredTasks.length === 0 && (

                      <p className="text-slate-500 text-xs py-4 text-center">
                        No tasks found.
                      </p>

                    )}

               

                  </div>

                </div>

              )

            })}

          </div>

        </div>

      ) : (

        <div className="my-8 text-center text-slate-400">
          {isActive} view is not implemented yet.
        </div>

      )}

    </>
  )
}

export default Tasks
