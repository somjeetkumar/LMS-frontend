import React from 'react'
import CreateTeacher from './CreateTeacher'

import Teachers from './Teachers'
import TeacherLayout from './TeacherLayout'



export const AdminTeacherRoute =  {
    path:"teacher", element:<TeacherLayout/>,children:[
        {path:"teacher", element:<Teachers/>},
        {path:"createTeacher", element:<CreateTeacher/>},
    ]
}
