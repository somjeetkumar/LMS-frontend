




import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../../services/api';
import { useGoBack } from './utils/Goback';

const CourseDetails = () => {
    const { id } = useParams();
    const goBack = useGoBack()

    const [courseData, setCourseData] = useState();
    // New states for certificate processing
    const [certLoading, setCertLoading] = useState(false);
    const [certError, setCertError] = useState('');

    useEffect(() => {
        const courseFact = async () => {
            const res = await api.get(`/study/course/${id}/subject`);
            setCourseData(res.data);
        };
        
        courseFact();
    }, [id]);

    // Handler to process the certificate API request
    const handleGetCertificate = async () => {
        setCertLoading(true);
        setCertError(''); // Reset errors on new attempt

        try {
            const res = await api.get(`/study/certificate/${id}/`);
            
            // Case A: Success (All tests passed, returns 200 OK)
            if (res.data && res.data.certificate_file) {
                // Safely open the certificate image in a new browser tab
                window.open(res.data.certificate_file, '_blank', 'noopener,noreferrer');
            } else {
                setCertError('Certificate URL not found in response.');
            }
        } catch (error) {
            // Case B: Failure (Incomplete coursework, returns 400 Bad Request)
            if (error.response && error.response.status === 400) {
                // Safely extract the error string from the array response format
                if (Array.isArray(error.response.data) && error.response.data[0]) {
                    setCertError(error.response.data[0]);
                } else if (typeof error.response.data === 'string') {
                    setCertError(error.response.data);
                } else {
                    setCertError('Please complete all tests before downloading the certificate.');
                }
            } else {
                setCertError('Failed to fetch certificate. Please try again later.');
            }
        } finally {
            setCertLoading(false);
        }
    };

    if (courseData === undefined) {
        return (
            <div className="w-full h-screen flex items-center justify-center bg-[#0d0e12] text-white">
                <div>Loading...</div>
            </div>
        );
    }

    return (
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
                <div className="w-full lg:w-[340px] xl:w-[360px] h-fit flex-shrink-0">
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

                            <div className="space-y-3">
                                {/* Meta Attributes Panel */}
                                {/* <div className="grid grid-cols-2 gap-3 py-3 border-t border-b border-gray-800/80 text-[11px] text-gray-400">
                                    <div>
                                        <span className="block text-gray-500 uppercase tracking-wider text-[9px] mb-0.5">Head Instructor</span>
                                        <span className="text-gray-200 font-medium block truncate">
                                            {courseData.M_teacher ? courseData.M_teacher.replace('head_teacher_', '') : 'N/A'}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="block text-gray-500 uppercase tracking-wider text-[9px] mb-0.5">Course Fee</span>
                                        <span className="text-blue-400 font-bold">₹{courseData.fee ? courseData.fee.toLocaleString('en-IN') : '0'}</span>
                                    </div>
                                </div> */}

                                {/* Theme Blue Action Button */}
                                {/* <button className="w-full py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 transition rounded-lg shadow-md shadow-blue-600/10">
                                    Enroll in Program
                                </button> */}

                                {/* Added Feature: Certificate Claim Button Area */}
                                <div className="pt-1">
                                    <button
                                        onClick={handleGetCertificate}
                                        disabled={certLoading}
                                        className={`w-full py-2.5 text-xs font-bold rounded-lg transition tracking-wide flex items-center justify-center gap-2 border ${
                                            certLoading 
                                                ? 'bg-gray-800 border-gray-700 text-gray-500 cursor-not-allowed'
                                                : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white border-transparent shadow-lg shadow-purple-500/10'
                                        }`}
                                    >
                                        {certLoading ? (
                                            <>
                                                <svg className="animate-spin h-3.5 w-3.5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Verifying Progress...
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                                                </svg>
                                                Claim Certificate
                                            </>
                                        )}
                                    </button>

                                    {/* Inline Custom Error Alert Block (Case B Response Banner) */}
                                    {certError && (
                                        <div className="mt-2.5 p-2.5 bg-red-950/40 border border-red-800/40 rounded-lg text-red-400 text-[11px] leading-relaxed flex items-start gap-1.5 animate-fadeIn">
                                            <svg className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span>{certError}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COMPONENT: Independently Scrollable Curriculum Section */}
                <div className="flex-1 lg:h-full lg:overflow-y-auto space-y-4 dashboard-scrolltrack lg:pr-2 pb-2">
                    
                    <div className="bg-[#16171d]/60 border border-gray-800/40 rounded-xl p-3 flex items-center justify-between flex-shrink-0">
                        <span className="text-xs md:text-sm font-medium text-gray-300">Modules in Curriculum</span>
                        <span className="text-[11px] text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded font-semibold">
                            {courseData.subjects ? courseData.subjects.length : 0} Tracks Found
                        </span>
                    </div>

                    {/* Render Stack Loop */}
                    <div className="space-y-3">
                        {courseData.subjects && courseData.subjects.map((subject, index) => (
                            <Link key={index} to={`/student/dashbord/myCourse/${id}/subject/${subject.id}`} className="flex flex-col sm:flex-row bg-[#16171d] rounded-xl border border-gray-800/60 hover:border-blue-500/30 transition overflow-hidden group">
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
                                            Instructor: <span className="text-gray-300 font-medium">{subject.teacher ? subject.teacher.replace('teacher_', '') : 'N/A'}</span>
                                        </span>
                                        <span className="text-blue-400 font-semibold group-hover:underline cursor-pointer">
                                            Explore Syllabus &rarr;
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                </div>

            </div>
        </div>
    );
};

export default CourseDetails;