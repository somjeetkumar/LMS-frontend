import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../../services/api';
import { handleBuyCourse } from './utils/BuyCourse';
import { useGoBack } from './utils/Goback';
export default function CourseDetailspublic() {

  const {id} = useParams()

    const [courseData,setCourseData] = useState()

    const goBack = useGoBack()
    
    



useEffect(() => {
    const courseFact = async()=>{
        const res = await api.get(`/study/course_all/${id}/subjects`)  
        setCourseData(res.data)
    }
    
    courseFact()
    
}, [])



if(courseData === undefined){
    return (
        <>
        <div>Loading...</div>
        </>
    )
}





  return (
    <div>
            <div className="w-full h-fet max-h-[calc(100vh-100px)] flex flex-col text-white bg-[#0d0e12] p-4 md:p-6 overflow-hidden">
              
              {/* Scrollbar Style Custom Tracking Layer Matching Theme Blue */}
              <style dangerouslySetInnerHTML={{__html: `
                .dashboard-scrolltrack::-webkit-scrollbar {
                  width: 5px;
                  height: 5px;
                }
                .dashboard-scrolltrack::-webkit-scrollbar-track {
                  background: #0d0e12;
                }
                .dashboard-scrolltrack::-webkit-scrollbar-thumb {
                  background: #242631;
                  border-radius: 4px;
                }
                .dashboard-scrolltrack::-webkit-scrollbar-thumb:hover {
                  background: #3b82f6; 
                }
                .dashboard-scrolltrack {
                  scrollbar-width: thin;
                  scrollbar-color: #242631 #0d0e12;
                }
              `}} />
        
              {/* Static Header Section */}
              <div className="mb-5 flex-shrink-0">
                <button className='py-2.5 px-4 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition shadow-lg shadow-purple-600/10' onClick={goBack}>Go back</button>
                <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">Course Syllabus View</h1>
                <p className="text-xs md:text-sm text-gray-400">Review complete program tracks, module configurations, and designated instructors.</p>
              </div>
        
              {/* Dynamic View Splitter Container */}
              <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0 overflow-y-auto lg:overflow-hidden dashboard-scrolltrack">
                
                {/* LEFT COMPONENT: Primary Frozen Course Card */}
                <div className="w-full lg:w-[340px] xl:w-[360px] h-fitflex-shrink-0">
                  <div className="bg-[#16171d] rounded-xl border border-gray-800/80 shadow-2xl h-fit flex flex-col overflow-hidden">
                    
                    {/* Aspect Ratio Controlled Cover Image */}
                    <div className="relative h-36 xl:h-40 w-full bg-gray-900 flex-shrink-0">
                      <img 
                        src={courseData.course_image} 
                        alt={courseData.title} 
                        className="object-cover w-full h-full opacity-80"
                      />
                      {/* Theme Blue Timing Badge */}
                      <div className="absolute top-2.5 right-2.5 bg-blue-600 text-[10px] px-2.5 py-1 font-semibold rounded shadow-md">
                        {courseData.duration}
                      </div>
                    </div>
        
                    {/* Content Payload */}
        
                    
                        <div className="p-4 flex flex-col justify-between flex-1 min-h-0 overflow-y-auto dashboard-scrolltrack">
                        <div>
                            <h2 className="text-base font-bold text-white mb-2 leading-snug">
                            {courseData.title}
                            </h2>
                            <p className="text-xs text-gray-400 leading-relaxed mb-4">
                            {courseData.desc}
                            </p>
                        </div>
        
                        <div>
                            {/* Meta Attributes Panel */}
                            <div className="grid grid-cols-2 gap-3 py-3 my-2 border-t border-b border-gray-800/80 text-[11px] text-gray-400">
                            <div>
                                <span className="block text-gray-500 uppercase tracking-wider text-[9px] mb-0.5">Head Instructor</span>
                                <span className="text-gray-200 font-medium block truncate">{courseData.M_teacher.replace('head_teacher_', '')}</span>
                            </div>
                            <div>
                                <span className="block text-gray-500 uppercase tracking-wider text-[9px] mb-0.5">Course Fee</span>
                                <span className="text-blue-400 font-bold">₹{courseData.fee.toLocaleString('en-IN')}</span>
                            </div>
                            </div>
        
                            {/* Theme Blue Action Button */}
                            <button onClick={() => handleBuyCourse(id)} className="w-full py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition rounded-lg shadow-md shadow-blue-600/10">
                            Enroll in Program
                            </button>
                        </div>
                        </div>
                    
                  </div>
                </div>
        
                {/* RIGHT COMPONENT: Independently Scrollable Curriculum Section */}
                <div className="flex-1 lg:h-full lg:overflow-y-auto space-y-4 dashboard-scrolltrack lg:pr-2 pb-2">
                  
                  <div className="bg-[#16171d]/60 border border-gray-800/40 rounded-xl p-3 flex items-center justify-between flex-shrink-0">
                    <span className="text-xs md:text-sm font-medium text-gray-300">Modules in Curriculum</span>
                    {/* Theme Blue Text Indicator Badge */}
                    <span className="text-[11px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded font-semibold">
                      {courseData.subjects.length} Tracks Found
                    </span>
                  </div>
        
                  {/* Render Stack Loop */}
                  <div className="space-y-3">
                    {courseData.subjects.map((subject, index) => (
                    // <Link ></Link>
                    
                      <div  key={index} to={`/student/dashbord/myCourse/${id}/subject/${subject.id}`} className="flex flex-col sm:flex-row bg-[#16171d] rounded-xl border border-gray-800/60 hover:border-blue-500/30 transition overflow-hidden group">
                       
                        {/* Subject Image Thumbnail Section */}
                        <div className="w-full sm:w-36 md:w-40 h-28 sm:h-auto bg-gradient-to-br from-gray-800 to-gray-900 relative flex-shrink-0">
                          {subject.sub_image ? (
                            <img 
                              src={subject.sub_image} 
                              alt={subject.sub_name} 
                              className="w-full h-full object-cover group-hover:scale-102 transition duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center">
                              <div className="w-7 h-7 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center mb-1 text-xs font-bold">
                                0{index + 1}
                              </div>
                              <span className="text-[9px] uppercase tracking-wider font-semibold text-gray-500">Module</span>
                            </div>
                          )}
                        </div>
        
                        {/* Subject Details */}
                        <div className="p-4 flex flex-col justify-between flex-1 min-w-0">
                          <div>
                            <div className="flex justify-between items-center gap-2 mb-1">
                              {/* Theme Blue Tracking Tag */}
                              <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider">
                                Module 0{index + 1}
                              </span>
                              <span className="text-[10px] text-gray-500 font-medium">
                                {subject.total_chapter} Chapters
                              </span>
                            </div>
        
                            <h3 className="text-sm font-bold text-white mb-1 group-hover:text-blue-400 transition truncate">
                              {subject.sub_name}
                            </h3>
                            <p className="text-[11px] leading-relaxed text-gray-400 line-clamp-2">
                              {subject.desc}
                            </p>
                          </div>
        
                          {/* Footer Segment */}
                          <div className="mt-3 pt-2.5 border-t border-gray-800/60 flex items-center justify-between text-[10px]">
                            <span className="text-gray-500">
                              Instructor: <span className="text-gray-300 font-medium">{subject.teacher.replace('teacher_', '')}</span>
                            </span>
                            {/* Theme Blue Interactive Action */}
                            <span className="text-blue-400 font-semibold group-hover:underline cursor-pointer">
                              Explore Syllabus &rarr;
                            </span>
                          </div>
                        </div>
                        
                      </div>
                    // </Link>
                    ))}
                  </div>
        
                </div>
        
              </div>
            </div>
    </div>
  )
}
