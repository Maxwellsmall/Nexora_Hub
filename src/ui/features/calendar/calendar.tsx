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
    parseISO(b.date)
  )

  if (dateComparison !== 0) return dateComparison

  return a.time.localeCompare(b.time)
})

const eventColors: Record<string, string> = {
   purple: "bg-purple-500/15 text-purple-400 border-purple-500/40",
    blue: "bg-blue-500/15 text-blue-400 border-blue-500/40",
    green: "bg-green-500/15 text-green-400 border-green-500/40",
    red: "bg-red-500/15 text-red-400 border-red-500/40"
}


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
        
                <button
                         onClick={() => {
                           setEventDate(format(selectedDate, "yyyy-MM-dd"));
                           setIsModalOpen(true);
                         }}
                         className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-sm"
                       >
                         <Plus size={16} />
                         Schedule Event
                       </button>
        
              </div>
               <div  className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 border border-slate-800 rounded-xl p-4 mb-6">
                      <div className='flex items-center gap-2 '>
                        <button 
                        onClick={handlePrevious}
                        className='p-2 rounded-md border border-slate-700 hover:bg-slate-800'>
                          <ChevronLeft size={10}/>
                        </button>

                        <button
                        onClick={handleToday}
                        className='px-4 py-2 text-sm border border-slate-700 rounded-md hover:bg-slate-800'

                        >
                          Today
                        </button>

                        <button
                        onClick={handleNext}
                         className='p-2 rounded-md border border-slate-700 hover:bg-slate-800'
                        >
                         <ChevronRight size={18} />
                        </button>

                        <h2 className='font-semibold ml-3'>
                          {calendarView === "Month"
                          ? format(currentDate, "MMMM yyyy")
                          : calendarView === "Week"
                           ? `${format(weekStart, "MMM d")} - ${format(weekEnd, "MMM d, yyyy")}`
                          : format(selectedDate, "MMMM d, yyyy")
                          }
                        </h2>


                      </div>
   



    </>
  )
}

export default calendar




