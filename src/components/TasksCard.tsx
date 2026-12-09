import React from 'react'


interface TasksCardProps {
    title: string
    innertitle:string
    icons: React.ReactNode
    colorIndicators: string
    paragrapgh:string
    bodyText:string
    footerLText:string
    footerRText:string
}

const TasksCard: React.FC<TasksCardProps> = ({
    title, 
    innertitle,
    icons,
    colorIndicators,
    paragrapgh,
    bodyText,
    footerLText,
    footerRText
}) => {

  return (
    <>
    <div className='w-[300px] px-3 flex flex-col py-3 rounded-lg gap-2 justify-center'>
    <div className='w-full flex justofy-between items-center'>
    <h3 className='text-white'>{title}</h3>
    <span className='text-slate-800'>{icons}</span>
    </div>

    <div className='w-full px-3 flex flex-col py-3 rounded-lg gap-2 justify-center'>
        <div className='flex justify-between items-center'>
            <div className='flex items-center gap-2'>
                <span className='roonded-full py-1 px-1 bg-red-500'>{colorIndicators}</span>
                <h4 className='text-slate-700'>{innertitle}</h4>
            </div>

            <div className='flex items-center gap-2'>
                <span className='text-slate-700'>{icons}</span>
                <span className='text-slate-700'>{icons}</span>
            </div>
        </div>

        <div className='flex flex-col'>
            <h2 className="text-white">{paragrapgh}</h2>
            <p className="text-slate-700">{bodyText}</p>
        </div>

        <div className='flex items-center justify-between'>
            <p className="text-white">{footerLText}</p>
            <p className="text-slate-700">{footerRText}</p>
        </div>
    </div>
    </div>
    </>
  )
}

export default TasksCard