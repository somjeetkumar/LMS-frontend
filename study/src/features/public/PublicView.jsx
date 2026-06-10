import React from 'react'
import Navbar from '../../components/layout/Navbar'
import { Outlet } from 'react-router-dom'
export default function PublicView() {
    
    return (
        <div>
        <Navbar/>
        <Outlet/>
    
    </div>
  )
}
