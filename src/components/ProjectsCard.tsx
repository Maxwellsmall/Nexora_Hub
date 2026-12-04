import React from 'react'

interface PropsCard{
    image:string
    imageRText: string
    imageLText: string
    title:string
    icon: React.ReactNode
    paragraphs:string
    progressbar:number
    percent: string
    footerLText:string
    footerRText:string

}


const ProjectsCard: React.FC<PropsCard> = ({image,imageRText,imageLText,title,icon,paragraphs,progressbar,percent,footerLText,footerRText
}: PropsCard) => {

    const safeProgress = Math.min(100, Math.max(0, progressbar))

  return (
    <div className='rounded-md w-[300px] py-3 px-2 border border-slate-500'>
        <div className=''>

        </div>
        <div>
            <h1>{title}</h1>
            <span className="">{icon}</span>
        </div>
        <p>{paragraphs}</p>
        <div className='flex items-center justify-between mb-2'>
        <span className="text-sm text-slate-400">
            Progress
        </span>

        <span className="text-sm text-white font-medium">
            {safeProgress}%
        </span>
        </div>

        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-purple-600 rounded-full transition-all duration-500"
          style={{ width: `${safeProgress}%` }}/>
        </div>

    </div>
  )
}

export default ProjectsCard