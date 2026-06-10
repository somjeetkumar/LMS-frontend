import React from 'react'
import { Outlet } from 'react-router-dom'
import { TeacherContextProvider } from './TeacherContext'

export default function TeacherLayout() {
    
  return (
    <div>
    <TeacherContextProvider>
        <Outlet/>    
    </TeacherContextProvider>
    </div>
  )
}
