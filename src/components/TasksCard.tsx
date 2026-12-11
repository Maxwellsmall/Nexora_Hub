
import React from 'react'

interface TasksCardProps {
    title: string
    innertitle: string
    icons: React.ReactNode
    colorIndicators: string
    paragraph: string
    bodyText: string
    footerLText: string
    footerRText: string
}

const TasksCard: React.FC<TasksCardProps> = ({
    title,
    innertitle,
    icons,
    colorIndicators,
    paragraph,
    bodyText,
    footerLText,
    footerRText
}) => {

    const priorityColor =
        footerLText === "Urgent" ? "text-red-400" :
        footerLText === "High" ? "text-orange-400" :
        footerLText === "Medium" ? "text-purple-400" :
        footerLText === "Low" ? "text-blue-400" :
        "text-slate-400"

    return (
        <div className="w-full bg-[#1c1c28] border border-slate-700/70 px-3 py-3 rounded-xl flex flex-col gap-3 hover:border-slate-500 transition-colors">

            <div className="w-full flex justify-between items-center gap-2">

                <div className="flex items-center gap-2 min-w-0">

                    <span className={`w-2 h-2 rounded-sm shrink-0 ${colorIndicators}`} />

                    <h3 className="text-slate-400 text-[11px] truncate">
                        {title}
                    </h3>

                </div>

                <span className="text-slate-500 shrink-0 cursor-pointer">
                    {icons}
                </span>

            </div>


            <h4 className="text-white text-[14px] font-medium leading-5">
                {innertitle}
            </h4>


            <div className="flex items-center">
                <p className="text-slate-500 text-[11px]">
                    {paragraph}
                </p>
            </div>


            <p className="text-slate-400 text-[12px] leading-5">
                {bodyText}
            </p>


            <div className="border-t border-slate-700/70 pt-3 flex items-center justify-between gap-2">

                <p className={`text-[12px] font-medium ${priorityColor}`}>
                    {footerLText}
                </p>

                <p className="text-slate-400 text-[11px]">
                    {footerRText}
                </p>

            </div>

        </div>
    )
}

export default TasksCard
