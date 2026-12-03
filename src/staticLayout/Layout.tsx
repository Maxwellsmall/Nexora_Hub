import React from 'react'
import Sidebar from "../components/static/Sidebar"
import Header from "../components/static/Header"
import {Outlet} from "react-router-dom"

const Layout = () => {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header />

        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout

