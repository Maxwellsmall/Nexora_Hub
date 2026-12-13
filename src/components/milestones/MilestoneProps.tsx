import React from 'react'



interface Props {
    headText: string
    number: string
}

const MilestoneProps: React.FC<Props> = ({headText,number}) => {

    return (
    <div className='w-[230px] py-3 bg-slate-900 px-4 rounded-[10px] flex flex-col justify-center items-start'>
        <div className=''>
            <p className='text-slate-500 text-[12px]'>{headText}</p>
        </div>
        <h1 className='text-white text-[25px] font-bold my-2'>{number}</h1>
    </div>
  )
}

export default MilestoneProps