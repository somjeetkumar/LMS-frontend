import React from 'react'
import Dashboard from './Dashboard'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
import TopNav from '../../../components/layout/TopNavDashbord'
// import { Icon } from 'lucide-react'
export default function AdminDashbordLayout() {
    
const Icon = ({ children }) => (
  <span className="flex h-8 w-8 min-w-8 items-center justify-center text-gray-300">
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {children}
    </svg>
  </span>
);

const menuItems = [
  {
    label: 'Dashboard',
    to: '/admin/dashbord',
    icon: (
      <Icon>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 13h6V4H4v9zm10 7h6V4h-6v16zM4 20h6v-4H4v4z" />
      </Icon>
    ),
  },
  {
    label: 'Courses Management',
    icon: (
      <Icon>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.5A7.5 7.5 0 0 0 5 4v14a7.5 7.5 0 0 1 7 2.5A7.5 7.5 0 0 1 19 18V4a7.5 7.5 0 0 0-7 2.5z" />
      </Icon>
    ),
    // Sub-items implemented here
    subItems: [
      { label: 'All Courses', to: '/admin/course/allCourse' },
      { label: 'Categories', to: '/admin/course/categories' },
      { label: 'Assign Head teacher', to: '/admin/course/assignHeadTeacher' },
      { label: 'Course Enrollments', to: '/admin/course/courseEnrollments' },
      { label: 'Course Create', to: '/admin/course/create' },
      { label: 'Subject Management', to: '/admin/course/SubjectManagement' },
      { label: 'Enrollment Management', to: '/admin/course/EnrollmentManagement' },
      { label: 'Course Analytics', to: '/admin/course/CourseAnalytics' },
      { label: 'Course Approval', to: '/admin/course/CourseApproval' },
    ]
    // 
  },
  {
    label: 'Teacher Management',
    to: '/admin/teacher',
    icon: (
      <Icon>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11a4 4 0 1 0-8 0m8 0a4 4 0 1 1-8 0m8 0v1a4 4 0 0 0 4 4h1M8 12a4 4 0 0 1-4 4H3m5 0h8" />
      </Icon>
    ),
    subItems: [
      { label: 'Teachers', to: '/admin/teacher/teacher'},
      { label: 'Create teacher', to: '/admin/teacher/createTeacher'},
    ]
  },
  {
    label: 'Student Management',
    icon: (
      <Icon>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m17 0v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm4 4a4 4 0 0 0 0-8" />
      </Icon>
    ),
    subItems: [
      { label: 'Student List', to: '/admin/students' },
      { label: 'Attendance', to: '/admin/students/attendance' },
    ]
  },
  {
    label: 'Subject Management',
    to: '/admin/subjects',
    icon: (
      <Icon>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h10" />
      </Icon>
    ),
  },
  {
    label: 'Chapter Management',
    to: '/admin/chapters',
    icon: (
      <Icon>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5h16v14H4V5zm4 4h8M8 13h5" />
      </Icon>
    ),
  },
  {
    label: 'Topic Management',
    to: '/admin/topics',
    icon: (
      <Icon>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v12m6-6H6" />
      </Icon>
    ),
  },
  {
    label: 'File Management',
    to: '/admin/files',
    icon: (
      <Icon>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 3h7l5 5v13H7V3zm7 0v6h5M10 13h6M10 17h4" />
      </Icon>
    ),
  },
];




    return (
        <div>
        <div className="flex bg-[#0a0a0f]">
            <TopNav/>
        <Sidebar menuItems={menuItems} />
        <main className="flex-1  pt-24 text-white"> 
            <Outlet/>
        
        </main>
      </div>
    </div>
  )
}
