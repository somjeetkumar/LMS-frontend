import React, { useEffect, useState } from 'react';
import api from '../../../services/api';
import { Link } from 'react-router-dom';
import { handleBuyCourse } from './utils/BuyCourse';



export default function AllCourse() {
    const [courses,setCourses]  = useState([])



console.log('req gone0');
  const courseFact = async()=>{
    console.log('req gone');
    const res = await api.get('/study/course_all')
    console.log('data from all course -> ',res,res.data);
    
    setCourses(res.data)
    
  }
useEffect(() => {
  courseFact()
}, [])

console.log('req gone 1');




  return (
    <div className="p-6 min-h-screen text-white bg-[#0d0e12]">
      {/* Header Section */}
      <div className="flex flex-col gap-4 justify-between items-start mb-8 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Explore New Courses</h1>
          <p className="text-sm text-gray-400">Discover and enroll in available tracks to expand your skills.</p>
        </div>
        
        {/* Search / Filter Counter */}
        <div className="text-sm text-gray-400 bg-[#16171d] px-4 py-2 rounded-lg border border-gray-800">
          Available Courses: <span className="text-purple-400 font-bold">{courses.length}</span>
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => (
          <div 
            key={course.id} 
            className="flex flex-col overflow-hidden bg-[#16171d] rounded-xl border border-gray-800/60 hover:border-purple-500/40 transition duration-300 group"
          >
            {/* Course Image Wrapper */}
            <div className="relative h-48 w-full overflow-hidden bg-gray-900">
              <img 
                src={course.course_image} 
                alt={course.title}
                className="object-cover w-full h-full transform group-hover:scale-105 transition duration-500 opacity-80 group-hover:opacity-100"
              />
              {/* Floating Category Badge over Image */}
              {/* <div className="absolute top-3 left-3">
                <span className={`px-2.5 py-1 text-xs font-semibold rounded-md backdrop-blur-sm ${course.badgeColor}`}>
                  {course.category}
                </span>
              </div> */}
            </div>

            {/* Card Content */}
            <div className="flex flex-col justify-between flex-1 p-5">
              <div>
                <div className="flex justify-between items-center mb-2">
                  {/* <span className="text-xs text-gray-500">{course.lessons} Lessons</span> */}
                  {/* <span className="text-xs text-purple-400 font-medium">New</span> */}
                </div>
                
                <h3 className="mb-2 text-lg font-bold text-white group-hover:text-purple-400 transition line-clamp-1">
                  {course.title}
                </h3>
                
                <p className="text-sm leading-relaxed text-gray-400 line-clamp-3">
                  {course.desc}
                </p>
                <br />
                <h2>{course.fee}/-</h2>
              </div>

              {/* Card Actions */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <Link to={`/student/dashbord/allCourse/${course.id}/courseDetails`} className="py-2.5 px-4 text-sm font-medium text-gray-400 bg-transparent border border-gray-800 rounded-lg hover:bg-gray-800 hover:text-white transition">
                  View Details
                </Link>
                <button    onClick={() => handleBuyCourse(course.id)}
                className="py-2.5 px-4 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition shadow-lg shadow-purple-600/10">
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
