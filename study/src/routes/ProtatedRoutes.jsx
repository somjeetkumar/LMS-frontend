import React from 'react'
import { useAuth } from '../context/AuthContext'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
export default function ProtatedRoutes() {
    const navigate =  useNavigate()
    
    const {user,loading} = useAuth()
    
    
    if(loading){
        return null;
    }
    if(!user){
        return <Navigate to={'/login'} replace />
    }
    return <Outlet/>
  
}
