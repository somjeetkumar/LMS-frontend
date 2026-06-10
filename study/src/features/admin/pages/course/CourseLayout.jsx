import React from 'react'
import { Outlet } from 'react-router-dom'
import { CourseProvider } from './admin.CourseContext'

export default function CourseLayout() {
    return (
    <div>
        
        <CourseProvider>
            <Outlet/>
        </CourseProvider>
        
    </div>
  )
}
