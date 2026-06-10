import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Publiclayout() {
    
  return (
    <div>
        <Navbar/>
        <div className="bg-[#0a0a0f] text-white overflow-hidden pt-32">
            <Outlet/>
        </div>
        <Footer/>
    </div>
  )
}
