import React from 'react'
import Sidebar from "../components/static/Sidebar"
import Header from "../components/static/Header"

const Layout = () => {
  return (
    <div className='flex w-full'>
        <Sidebar/>
        <Header/>
    </div>
  )
}

export default Layout