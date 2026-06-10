import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Home from '../features/public/pages/Home'
import Publiclayout from '../components/layout/Public.layout.jsx'
import Login from '../features/auth/pages/Login.jsx'
import Register from '../features/auth/pages/Register.jsx'
import DashboardLayout from '../components/layout/DashboardLayout.jsx'
import ProtatedRoutes from './ProtatedRoutes.jsx'
import ForgotPassword from '../features/auth/pages/ForgotPassword.jsx'
import AdminDashbordLayout from '../features/admin/pages/AdminDashbordLayout.jsx'
import Dashboard from '../features/admin/pages/Dashboard.jsx'
import { AdminRoutes } from '../features/admin/pages/Admin.Routes.jsx'
import { StudentRoutes } from '../features/student/Student.Routes.jsx'
import About from '../features/student/pages/About.jsx'
import Contaxt from '../features/student/pages/Contaxt.jsx'
import OutTeam from '../features/student/pages/OutTeam.jsx'
import CourseList from '../features/public/pages/CourseList.jsx'


import CourseDetails from '../features/public/pages/CourseDetails.jsx'
import NotFound from '../features/NotFound.jsx'


// E:\CODEING\main_project\Online_study_playform\forntend_2.0\study\src\features\public\pages\CourseDetails.jsx
const router = createBrowserRouter([
    
    {path:'/',element:<Publiclayout/>, children:[
        {path:'/',element:<Home/>},
        {path:'login',element:<Login/>},
        {path:'register',element:<Register/>},
        {path:'forgotPassword',element:<ForgotPassword/>},
        {path:'about',element:<About/>},
        {path:'contect',element:<Contaxt/>},
        {path:'courses',element:<CourseList/>},
        {path:'courses/:id',element:<CourseDetails/>},
        {path:'ourteam',element:<OutTeam/>},
        {path: "*",element: <NotFound />,},
        
    ]},
    AdminRoutes,
    StudentRoutes,


])

export default router
