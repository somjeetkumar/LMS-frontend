import React from 'react'
import AllCourses from './AllCourses'
import AssignHeadTeacher from './AssignHeadTeacher'
import Categories from './Categories'
import CourseEnrollments from './CourseEnrollments'
import CourseCreate from './CourseCreate'
import CourseDetails from './CourseDetails'
import EditCourse from './EditCourse'
import SubjectManagement from './SubjectManagement'
import EnrollmentManagement from './EnrollmentManagement'
import CourseApproval from './CourseApproval'
import CourseAnalytics from './CourseAnalytics'
import CourseLayout from './CourseLayout'
import ShowSubjects from './ShowSubjectCourse'
import CreateSubject from './CreateSubject'
import CreateCourse from './CourseCreate'
import UpdateSubject from '../Subject/UpdateSubject'




export const AdminCourseRoute = {
  path:"course", element:<CourseLayout/>, children:[
    {path:"allCourse", element:<AllCourses/>},
    {path:"assignHeadTeacher", element:<AssignHeadTeacher/>},
    {path:"categories", element:<Categories/>},
    {path:"courseEnrollments", element:<CourseEnrollments/>},
    {path:"create", element:<CreateCourse/>},
    {path:"details", element:<CourseDetails/>},
    {path:"edit/:id", element:<EditCourse/>},
    {path:"subjectManagement", element:<SubjectManagement/>},
    {path:"EnrollmentManagement", element:<EnrollmentManagement/>},
    {path:"CourseAnalytics", element:<CourseAnalytics/>},
    {path:"CourseApproval", element:<CourseApproval/>},
    {path:":id/subject", element:<ShowSubjects/>},
    {path:":id/subjectCreate", element:<CreateSubject/>},
    {path:":id/UpdateSubject/:sub", element:<UpdateSubject/>},
    
    // 
  ]
}

