import React from 'react'
import TopNav from './TopNavDashbord'
import { useAuth } from '../../context/AuthContext'
import Dashboard from '../../features/admin/pages/Dashboard'
import AdminDashbordLayout from '../../features/admin/pages/AdminDashbordLayout'

export default function DashboardLayout() {
  const {user,loading} = useAuth()
  
  
  
  return (
    <div>
      
      
    </div>
  )
}
