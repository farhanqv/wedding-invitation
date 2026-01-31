import React from 'react'
import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Sidebar from '../components/Sidebar'
import BottomNavbar from '../components/BottomNavbar'

const MainLayout = () => {
  const [header, setHeader] = useState({
      featureTitle: "Feature Title",
    })

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:ml-44">
        <Navbar {...header} />
        <main className="flex-1 bg-gray-100 py-4 lg:py-10 px-4 lg:px-8 xl:px-20">
          <p className="lg:hidden pb-4 font-bold">{header.featureTitle}</p>
          <Outlet context={{ setHeader }} />
        </main>
        <Footer />
      </div>
      <BottomNavbar />
    </div>
  )
}

export default MainLayout
