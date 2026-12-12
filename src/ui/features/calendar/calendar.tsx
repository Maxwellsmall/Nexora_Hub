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

  const upcomingEvents = [...events]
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
    <div className='text-white pb-8'>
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
                           className="p-2 rounded-md border border-slate-700 hover:bg-slate-800"
                         >
                           <ChevronLeft size={18} />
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

                      <div className="flex items-center bg-slate-800 p-1 rounded-lg">
                        {(["Month", "Week", "Day"] as const).map((view) => (
                          
                          <button
                          key={view}
                          onClick={() => setCalendarView(view)}
                          className={`px-4 py-2 rounded-md text-sm transition-colors ${
                            calendarView === view
                            ? "bg-purple-600 text-white"
                            : "text-slate-400 hover:text-white"
                          }`}
                          >
                            {view}
                          </button>
                        ))

                        }

                      </div>


                </div>

              

                    <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-5">
                    
                            {/* CALENDAR GRID */}
                    
                            <div className="border border-slate-800 bg-slate-900 rounded-xl overflow-hidden">
                    
                              {/* WEEKDAY HEADINGS */}
                    
                              <div
                                className="grid border-b border-slate-800"
                                style={{
                                  gridTemplateColumns: `repeat(${calendarView === "Day" ? 1 : 7}, minmax(0, 1fr))`
                                }}
                              >
                    
                                {calendarView === "Day" ? (
                                  <div className="p-4 text-center text-sm text-slate-400">
                                    {format(selectedDate, "EEEE")}
                                  </div>
                                ) : (
                                  weekdays.map((day) => (
                                    <div
                                      key={day}
                                      className="p-3 text-center text-xs text-slate-400"
                                    >
                                      {day}
                                    </div>
                                  ))
                                )}
                    
                              </div>
                    
                    
                              {/* CALENDAR DATES */}
                    
                              <div
                                className="grid"
                                style={{
                                  gridTemplateColumns: `repeat(${calendarView === "Day" ? 1 : 7}, minmax(0, 1fr))`
                                }}
                              >
                    
                                {calendarDates.map((date) => {
                    
                                  const dayEvents = getDayEvents(date);
                    
                                  const isSelected = isSameDay(date, selectedDate);
                    
                                  const isCurrentMonth = isSameMonth(
                                    date,
                                    currentDate
                                  );
                    
                                  return (
                    
                                    <div
                                      key={date.toISOString()}
                                      onClick={() => handleDateSelect(date)}
                                      className={`min-h-[130px] p-2 border-r border-b border-slate-800 cursor-pointer hover:bg-slate-800/60 transition-colors ${
                                        isSelected ? "bg-purple-500/10" : ""
                                      } ${
                                        calendarView === "Day" ? "min-h-[300px]" : ""
                                      }`}
                                    >
                    
                                      {/* DATE NUMBER */}
                    
                                      <div className="flex items-center justify-between mb-2">
                    
                                        <span
                                          className={`text-sm rounded-md px-2 py-1 ${
                                            isToday(date)
                                              ? "bg-purple-600 text-white"
                                              : isCurrentMonth
                                              ? "text-white"
                                              : "text-slate-600"
                                          }`}
                                        >
                                          {format(date, "d")}
                                        </span>
                    
                                        {dayEvents.length > 0 && (
                                          <span className="text-xs text-slate-500">
                                            {dayEvents.length} due
                                          </span>
                                        )}
                    
                                      </div>
                    
                    
                                      {/* EVENT INDICATORS */}
                    
                                      <div className="flex flex-col gap-1">
                    
                                        {dayEvents.slice(0, 3).map((event) => (
                    
                                          <div
                                            key={event.id}
                                            className={`border rounded px-1.5 py-1 text-[10px] truncate ${
                                              eventColors[event.color]
                                            }`}
                                          >
                                            {event.time} {event.title}
                                          </div>
                    
                                        ))}
                    
                                        {dayEvents.length > 3 && (
                                          <span className="text-[10px] text-slate-400">
                                            +{dayEvents.length - 3} more
                                          </span>
                                        )}
                    
                                      </div>
                    
                                    </div>
                    
                                  );
                    
                                })}
                    
                              </div>
                    
                            </div>
                    
                    
                            {/* RIGHT SIDEBAR */}
                    
                            <div className="flex flex-col gap-5">
                    
                              {/* DAILY AGENDA */}
                    
                              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                    
                                <div className="flex justify-between items-center mb-5">
                    
                                  <div>
                                    <h3 className="font-semibold">
                                      {format(selectedDate, "EEEE, MMM d")}
                                    </h3>
                    
                                    <p className="text-xs text-slate-400 mt-1">
                                      Daily agenda & deadlines
                                    </p>
                                  </div>
                    
                                  <button
                                    onClick={() => {
                                      setEventDate(format(selectedDate, "yyyy-MM-dd"));
                                      setIsModalOpen(true);
                                    }}
                                    className="flex items-center gap-1 px-3 py-2 border border-slate-700 rounded-lg text-sm hover:bg-slate-800"
                                  >
                                    <Plus size={15} />
                                    Add
                                  </button>
                    
                                </div>
                    
                    
                                {getDayEvents(selectedDate).length === 0 ? (
                    
                                  <p className="text-sm text-slate-500">
                                    No events scheduled for this day.
                                  </p>
                    
                                ) : (
                    
                                  getDayEvents(selectedDate).map((event) => (
                    
                                    <div
                                      key={event.id}
                                      className="flex items-start gap-3 p-3 border border-slate-800 rounded-lg mb-2"
                                    >
                    
                                      <CalendarDays
                                        size={17}
                                        className="text-purple-400 mt-1"
                                      />
                    
                                      <div className="min-w-0">
                    
                                        <p className="text-sm font-medium">
                                          {event.title}
                                        </p>
                    
                                        <p className="text-xs text-slate-400 mt-1">
                                          {event.time} · {event.category}
                                        </p>
                    
                                      </div>
                    
                                    </div>
                    
                                  ))
                    
                                )}
                    
                              </div>
                    
                    
                              {/* UPCOMING DEADLINES */}
                    
                              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
                    
                                <div className="flex items-center gap-2 mb-5">
                    
                                  <CheckCircle2
                                    size={18}
                                    className="text-purple-400"
                                  />
                    
                                  <h3 className="font-semibold">
                                    Upcoming Deadlines
                                  </h3>
                    
                                </div>
                    
                    
                                {upcomingEvents.length === 0 ? (
                    
                                  <p className="text-sm text-slate-500">
                                    No upcoming events.
                                  </p>
                    
                                ) : (
                    
                                  upcomingEvents.map((event) => (
                    
                                    <div
                                      key={event.id}
                                      className="flex justify-between gap-3 py-3 border-b border-slate-800 last:border-0"
                                    >
                    
                                      <div className="min-w-0">
                    
                                        <p className="text-sm truncate">
                                          {event.title}
                                        </p>
                    
                                        <p className="text-xs text-slate-500 mt-1">
                                          {event.category}
                                        </p>
                    
                                      </div>
                    
                                      <span className="text-xs text-slate-400 whitespace-nowrap">
                                        {format(parseISO(event.date), "MMM d")}
                                      </span>
                    
                                    </div>
                    
                                  ))
                    
                                )}
                    
                              </div>
                    
                            </div>
                    
                          </div>

                {isModalOpen && (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">

          <form
            onSubmit={handleAddEvent}
            className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-md"
          >

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-lg font-semibold">
                Schedule New Event
              </h2>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X size={20} />
              </button>

            </div>


            <div className="flex flex-col gap-4">

              <div>
                <label className="block text-sm mb-2">
                  Event Title
                </label>

                <input
                  required
                  value={eventTitle}
                  onChange={(e) => setEventTilte(e.target.value)}
                  placeholder="Enter event title"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none text-white"
                />
              </div>


              <div>
                <label className="block text-sm mb-2">
                  Event Date
                </label>

                <input
                  required
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none text-white"
                />
              </div>


              <div>
                <label className="block text-sm mb-2">
                  Event Time
                </label>

                <input
                  required
                  type="time"
                  value={eventTime}
                  onChange={(e) => setEventTime(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none text-white"
                />
              </div>

            </div>


            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 rounded-lg py-3 mt-6 text-sm font-medium"
            >
              Create Event
            </button>

          </form>

        </div>
                )}
        </div>

   

    </>
  )
}

export default calendar




