import React, { Children } from 'react'
import AdminDashbordLayout from './AdminDashbordLayout.jsx'
import Dashboard from './Dashboard.jsx'


import { AdminTeacherRoute } from './teacher/Admin.Teacher.Route.jsx'
import { AdminCourseRoute } from './course/Admin.Course.Route.jsx'


export const AdminRoutes =  {
    
    path:"/admin",
    element:<AdminDashbordLayout/>, children:[
        {path:'dashbord', element:<Dashboard/>},
        AdminCourseRoute,
        AdminTeacherRoute,
    ]
}