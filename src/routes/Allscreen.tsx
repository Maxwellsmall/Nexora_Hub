import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Overview from '../ui/features/dashboard/Overview'
import Layout from '../staticLayout/Layout'
import MyProject from '../ui/features/projects/MyProject'
import Tasks from "../ui/features/tasks/Tasks"
import Calendar from "../ui/features/calendar/calendar"
import Milestones from "../ui/features/milestone/Milestone"
import Analytics from "../ui/features/analytics/Analytics"
import Settings from "../ui/features/settings/Settings"

const Allscreen = () => {
  return (
    <>
    <Routes>
    <Route path="/" element={<Layout/>}>
      <Route index element={<Overview/>}/>
      <Route path='myproject' element={<MyProject/>}/>
      <Route path='tasks' element={<Tasks/>}/>
      <Route path='calendar' element={<Calendar/>}/>
      <Route path='milestones' element={<Milestones/>}/>
      <Route path='milestones' element={<Milestones/>}/>
      <Route path='milestones' element={<Milestones/>}/>
      <Route path='milestones' element={<Milestones/>}/>
      <Route path='analytics' element={<Analytics/>}/>
      <Route path='settings' element={<Settings/>}/>

    </Route>

    </Routes>
    </>
  )
}

export default Allscreen