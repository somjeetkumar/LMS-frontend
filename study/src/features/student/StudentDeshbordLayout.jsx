import React from 'react'
import { Outlet } from 'react-router-dom'
import TopNav from '../../components/layout/TopNavDashbord'
import Sidebar from '../admin/components/Sidebar';
// import { Sidebar } from 'lucide-react'


export default function StudentDeshbordLayout() {

const Icon = ({ children }) => (
  <span className="flex h-8 w-8 min-w-8 items-center justify-center text-gray-300">
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      {children}
    </svg>
  </span>
);

const menuItems = [
  {
    label: 'My course',
    to: '/student/dashbord/myCourse',
    icon: (
      <Icon>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
       </Icon>
    ),
  },
{
    label: 'All course',
    to: '/student/dashbord/allCourse',
    icon: (
      <Icon>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 13h6V4H4v9zm10 7h6V4h-6v16zM4 20h6v-4H4v4z" />
       </Icon>
    ),
  },
  
  {
    label: 'About us',
    to: '/student/dashbord/about',
    icon: (
        <Icon>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </Icon>
    ),
  },
    {
    label: 'Our Team',
    to: '/student/dashbord/ourteam',
    icon: (
        <Icon>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zm7-3a3 3 0 013 3v2M16 3.13a4 4 0 010 7.75" />
        </Icon>
    ),
  },
  {
    label: 'Contact us',
    to: '/student/dashbord/contect',
    icon: (
        <Icon>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </Icon>
    ),
  }
  
];

    
  return (
        <div>
        <div className="flex bg-[#0a0a0f]">
            <TopNav/>
        <Sidebar menuItems={menuItems}/>
        <main className="flex-1  pt-15 text-white"> 
            <Outlet/>
        
        </main>
      </div>
    </div>
  
  )
}




