import React, {useState} from 'react'
import { ChevronDown, Plus, Search, LayoutDashboard, Grid, Plane, Ellipsis } from 'lucide-react'
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  addDays,
  subDays,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfDay,
  compareAsc
} from "date-fns";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  CheckCircle2,
  X
} from "lucide-react";

type CalendarView = "Month" | "Week" | "Day"

interface CalendarEvent {
  id: number
  title: string
  date: string
  time: string
  category:string
  color:string
}



const calendar = () => {


const [currentDate, setCurrentDate] = useState(new Date())

const [selectedDate, setSelectedDate] = useState(new Date())

const [calendarView, setCalendarView] = useState<CalendarView>("Month")

const [isModalOpen, setIsModalOpen] = useState(false)

 const [events, setEvents] = useState<CalendarEvent[]>([
    {
      id: 1,
      title: "Evaluate Tree-sitter WASM bundle size",
      date: "202-12-11",
      time: "09:30",
      category: "Task DUe",
      color: "purple"
    },
    {
      id: 2,
      title: "Evaluate Tree-sitter WASM bundle size",
      date: "202-12-11",
      time: "09:30",
      category: "Task DUe",
      color: "purple"
    },
    {
      id: 3,
      title: "Evaluate Tree-sitter WASM bundle size",
      date: "202-12-11",
      time: "09:30",
      category: "Task DUe",
      color: "purple"
    },
    {
      id: 4,
      title: "Evaluate Tree-sitter WASM bundle size",
      date: "202-12-11",
      time: "09:30",
      category: "Task DUe",
      color: "purple"
    },
  ]);

  const [eventTitle, setEventTilte] = useState("")
  const [eventDate, setEventDate] = useState(
    format(selectedDate, "yyyy-MM-dd")
  )
  const [eventTime, setEventTime] = useState("9:00")

  const monthStart = startOfWeek(
    startOfMonth(currentDate),
    { weekStartsOn: 1}
  );

  const monthEnd = endOfWeek(
    endOfMonth(currentDate),
    {weekStartsOn: 1}
  )

  const weekStart = startOfWeek(
    selectedDate,
    { weekStartsOn: 1}
  )

  const weekEnd = endOfWeek(
    selectedDate,
    {weekStartsOn: 1}
  )

  const calendarDates = 
  calendarView === "Month"
  ? eachDayOfInterval({
    start: monthStart,
    end: monthEnd
  })
  : calendarView === "Week"
  ? eachDayOfInterval({
    start: weekStart,
    end: weekEnd
  })
  : [selectedDate]


  const weekdays = [
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat",
    "Sun"
  ]

  const getDayEvents = (date: Date) => {
    return events.filter((event) => 
    isSameDay(parseISO(event.date), date)
  )
  }

  const handlePrevious = () => {
    if (calendarView === "Month") {
      setCurrentDate(subMonths(selectedDate, 1))
    }

    if (calendarView === "Week") {
      const previous = subWeeks(selectedDate, 1)
      setSelectedDate(previous)
      setCurrentDate(previous)
    }

    if (calendarView === "Day") {
      const previous = subDays(selectedDate, 1);
      setSelectedDate(previous)
      setCurrentDate(previous)
    }
  }

  const handleNext = () => {
    if (calendarView === "Month") {
      setCurrentDate(addMonths(currentDate, 1))
    }

    if (calendarView === "Week") {
      const next = addWeeks(selectedDate, 1)
      setSelectedDate(next)
      setCurrentDate(next)
    }

    if (calendarView === "Day") {
      const next = addDays(selectedDate, 1)
      setSelectedDate(next)
      setSelectedDate(next)
    }
  }

  const handleToday = () => {
    const today = new Date()

    setCurrentDate(today)
    setSelectedDate(today)
  }


  const handleDateSelect = (date: Date) => {
    setSelectedDate(date)
    setCurrentDate(date)
  }

  const handleAddEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if(!eventTitle.trim() || !eventDate) return;

    const newEvent: CalendarEvent = {
      id: Date.now(),
      title: eventTitle,
      date: eventDate,
      time: eventTime,
      category: "Meeting",
      color: "purple"
    }

    setEvents((previousEvents) => [
      ...previousEvents,
      newEvent
    ])

    setSelectedDate(parseISO(eventDate))
    setCurrentDate(parseISO(eventDate))

    setEventTilte("")
    setEventTime("9:00")
    setIsModalOpen(false)
  }

  const upComingEvents = [...events]
  .filter((event) => 
  parseISO(event.date) >= startOfDay(new Date())
)
.sort((a, b) => {
  const dateComparison = compareAsc(
    parseISO(a.date),
    
  )
})


  return (
    <>
        <div className="flex w-full items-center justify-between my-8">
        
                <div>
                  <h1 className="text-white text-[25px] font-semibold">
                    Calendar & Scheduling
                  </h1>
        
                  <p className="text-slate-400 text-[15px]">
                    Coordinate deep-work blocks, project milestones, and task deadlines.
                  </p>
                </div>
        
                <button className="flex gap-2 text-white rounded-lg text-[14px] items-center py-2 px-3 cursor-pointer bg-purple-600 hover:bg-purple-700 transition-colors">
                  <Plus size={15} />
                  Schedule Events
                </button>
        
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
    {/* <div className='w-full items-center justify-between flex '>
    <div>

    </div>
    </div> */}



    </>
  )
}

export default calendar




