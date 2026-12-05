
import React from 'react'

interface PropsCard {
    image: string
    imageRText: string
    imageLText: string
    title: string
    icon: React.ReactNode
    paragraphs: string
    progressbar: number
    footerLText: string
    footerRText: string
}

const ProjectsCard: React.FC<PropsCard> = ({
    image,
    imageRText,
    imageLText,
    title,
    icon,
    paragraphs,
    progressbar,
    footerLText,
    footerRText
}) => {

    const safeProgress = Math.min(100, Math.max(0, progressbar))

    return (
        <div className="rounded-[10px] w-full min-w-0 border border-slate-500 overflow-hidden">

            <div
                className="flex items-end px-2 justify-between"
                style={{
                    backgroundImage: `url(${image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '150px',
                    width: '100%',
                }}
            >
                <span className="text-white">{imageLText}</span>
                <span className="text-green-500">{imageRText}</span>
            </div>

            <div className="px-2 py-3 min-w-0">

                <div className="flex my-2 items-center justify-between gap-2 min-w-0">
                    <h1 className="text-white font-bold text-[15px] min-w-0 break-words">
                        {title}
                    </h1>
                    <span className="text-slate-400 shrink-0">{icon}</span>
                </div>

                <p className="text-slate-400 my-1 text-sm break-words">
                    {paragraphs}
                </p>

                <div className="flex my-4 items-center justify-between mb-2">
                    <span className="text-sm text-slate-400">
                        Progress
                    </span>

                    <span className="text-sm text-white font-medium">
                        {safeProgress}%
                    </span>
                </div>

                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                        className={`h-full bg-purple-600 rounded-full transition-all duration-500 ${
                            active ? ""
                        }`}
                        style={{ width: `${safeProgress}%` }}
                    />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-1 mt-2">
                    <span className="text-slate-400 text-[14px]">
                        {footerLText}
                    </span>

                    <span className="text-slate-400 text-[14px]">
                        {footerRText}
                    </span>
                </div>

            </div>
        </div>
    )
}

export default ProjectsCard
