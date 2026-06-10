import React, { Children } from 'react'
import StudentDeshbordLayout from './StudentDeshbordLayout'
import AllCourse from './pages/AllCourse'
import MyCourse from './pages/MyCourse'
import OutTeam from './pages/OutTeam'
import Contaxt from './pages/Contaxt'
import About from './pages/About'
import CourseDetails from './pages/CourseDetails'
import SubjectDetails from './pages/SubjectDetails'
import ChapterDetail from './pages/ChapterDetail'
import QuizContainer from './pages/QuizContainer'
import CourseDetailspublic from './pages/CourseDetailspublic'


 export const StudentRoutes = {
    path:"/student/dashbord",
    element:<StudentDeshbordLayout/>, children:[
        {path:'allCourse',element:<AllCourse/>},
        {path:'allCourse/:id/courseDetails',element:<CourseDetailspublic/>},
        {path:'myCourse',element:<MyCourse/>},
        {path:'myCourse/:id/subject',element:<CourseDetails/>},
        {path:'myCourse/:id/subject/:sub_id',element:<SubjectDetails/>},
        {path:'myCourse/chapter/:ch_id',element:<ChapterDetail/>},
        {path:'myCourse/chapter/:ch_id/startTest',element:<QuizContainer/>},

        {path:'about',element:<About/>},
        
        {path:'contect',element:<Contaxt/>},
        {path:'ourteam',element:<OutTeam/>},
    ]
 }

