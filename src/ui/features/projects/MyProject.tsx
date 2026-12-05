import { ChevronDown, Plus, Search, LayoutDashboard, Grid, Plane, Ellipsis } from 'lucide-react'
import React from 'react'
import ProjectsCard from '../../../components/ProjectsCard'



const MyProject = () => {

    const cardData = [
        {
                image: "/image1.png",
                imageRText: "Active",
                imageLText: "Engineering",
                title: "Vanguage Edge Compute Mesh",
                icon: <Ellipsis/>,
                paragraphs: "Low-latency regional worker routing engine with deterministic failover, request",
                progressbar: 72,
                footerLText: "urgent - 1/3 tasks",
                footerRText: "Due Dec 12 2026",
        },
        {
                image: "/image3.png",
                imageRText: "Active",
                imageLText: "Design System",
                title: "Prism Design Sytem v3",
                icon: <Ellipsis/>,
                paragraphs: "Unified dark-first React primitive library, accessible command palette, and",
                progressbar: 64,
                footerLText: "urgent - 1/3 tasks",
                footerRText: "Due Dec 12 2026",
        },
        {
                image: "/image4.png",
                imageRText: "Active",
                imageLText: "Client Delivery",
                title: "Meridian Treasury Portal",
                icon: <Ellipsis/>,
                paragraphs: "Client engagement delivering real-time multi-currency cashflow projections,",
                progressbar: 85,
                footerLText: "urgent - 1/3 tasks",
                footerRText: "Due Dec 12 2026",
        },
        
        
            {
                image: "/image3.png",
                imageRText: "Planning",
                imageLText: "Research",
                title: "Semantic Codebase Indexer",
                icon: <Ellipsis/>,
                paragraphs: "Research spike exploring AST chunking strategies and incremental symbol",
                progressbar: 20,
                footerLText: "urgent - 1/3 tasks",
                footerRText: "Due Dec 12 2026",
        },
        
            {
                image: "/image5.png",
                imageRText: "Active",
                imageLText: "Open Source",
                title: "NexCLI Local Dev Runner",
                icon: <Ellipsis/>,
                paragraphs: "Open-source TypeScript CLI orchestrating monorepo task graphs, incremental builds,",
                progressbar: 48,
                footerLText: "urgent - 1/3 tasks",
                footerRText: "Due Dec 12 2026",
        },
        
            {
                image: "/image4.png",
                imageRText: "Completed",
                imageLText: "Devop",
                title: "Hermetic Build Pipeline Migration",
                icon: <Ellipsis/>,
                paragraphs: "Standardized ephemeral build runners with deterministic container caching and automated security SBOM checks.",
                progressbar: 100,
                footerLText: "urgent - 1/3 tasks",
                footerRText: "Due Dec 12 2026",
        },
    ]

  return (
    <>
    <div className='flex w-full items-center justify-between my-8'>
        <div className='flex flex-col justify-center'>
        <h1 className='text-white text-[25px] font-semibold'>Projects</h1>
        <p className="text-slate-400 text-[15px]">Track deliverables, milestones, and active scopes across your workspace.</p>
    </div>
    <div className="flex items-center justify-center">
         <button className='flex gap-1 text-white rounded-lg text-[14px] items-center py-2 px-3 cursor-pointer hover:bg-purple-700 bg-purple-600 transition-colors'>
            <span><Plus size={14}/></span>
             New Projects
            </button>
    </div>
    </div>

    <div className='w-full bg-slate-900 rounded-md flex items-center justify-center gap-3 p-5'>
    <div className='flex gap-2 items-center px-4 py-1.5 rounded-md border border-slate-500'>
        <Search className="text-slate-500" size={17}/>
        <input type="text" placeholder='Search project by name, scope or category' className='outline-0 w-[300px]'/>
    </div>
    <button className='flex gap-2 items-center cursor-pointer px-2 py-1.5 rounded-md border border-slate-500'>
        <span className='text-white text-[14px]'>All Categories</span>
        <ChevronDown className='text-white'/>
    </button>
    <button className='flex gap-2 items-center cursor-pointer px-2 py-1.5 rounded-md border border-slate-500'>
        <span className='text-white text-[14px]'>Non-Archieved</span>
        <ChevronDown className='text-white'/>
    </button>
    <button className='flex gap-2 items-center cursor-pointer px-2 py-1.5 rounded-md border border-slate-500'>
        <span className='text-white text-[14px]'>Recently Upda...</span>
        <ChevronDown className='text-white'/>
    </button>

    <div className='flex gap-2 items-center px-2 py-1.5 rounded-md border border-slate-500'>
        <LayoutDashboard className='text-white cursor-pointer'/>
        <Grid className='text-white cursor-pointer'/>
    </div>
    </div>

    <div className="my-5 grid grid-cols-3 gap-5">
        {cardData.map((item, id) => (
        <div key={id} className=''>
            <ProjectsCard
                image={item.image} 
                imageRText={item.imageRText}
                imageLText={item.imageLText}
                title={item.title}
                icon={item.icon}
                paragraphs={item.paragraphs}
                progressbar={item.progressbar}
                footerLText={item.footerLText}
                footerRText={item.footerRText}
            />
        </div>
    ))}
    </div>
    </>
  )
}

export default MyProject