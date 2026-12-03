import React from 'react'



interface Props {
    headText: string
    icon: React.ReactNode
    number: string
    footerText: string
}

const OverViewProps: React.FC<Props> = ({headText,icon,number,footerText}) => {

    return (
    <div className='w-[150px] py-3 bg-slate-900 px-4 rounded-[10px] flex flex-col justify-center items-start'>
        <div className='flex items-center w-full justify-between'>
            <p className='text-slate-500 text-[12px]'>{headText}</p>
            <span className='text-slate-500'>{icon}</span>
        </div>
        <h1 className='text-white text-[25px] font-bold my-2'>{number}</h1>
        <p className='text-slate-500 text-[12px]'>{footerText}</p>
    </div>
  )
}

export default OverViewProps