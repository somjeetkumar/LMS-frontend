
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../../../services/api';
import { useGoBack } from './utils/Goback';

const SubjectDetails = () => {
  const goBack = useGoBack()
  const { sub_id } = useParams();
  const [subjectData, setSubjectData] = useState(null);
  
  useEffect(() => {
    
    
    const fatchSbujectData = async () => {
      const res = await api.get(`/study/subject/${sub_id}`);
    
      setSubjectData(res.data);
    };
    if (sub_id) {
      fatchSbujectData();
    }
  }, [sub_id]);

  if (!subjectData) {
    return (
      <div className="w-full h-full max-h-[calc(100vh-100px)] flex items-center justify-center text-white bg-[#0d0e12]">
        Loading...
      </div>
    );
  }

  return (
    <div className="w-full h-full max-h-[calc(100vh-100px)] flex flex-col text-white bg-[#0d0e12] p-4 md:p-6 overflow-hidden">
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

      {/* Static Navigation Context Header */}
      <div className="mb-5 flex-shrink-0">
            <button className='py-2.5 px-4 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition shadow-lg shadow-purple-600/10' onClick={goBack}>Go back</button>
        <span className="text-xs font-semibold text-blue-500 uppercase tracking-widest block mb-0.5">
          {subjectData.course}
        </span>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white truncate">
          {subjectData.sub_name}
        </h1>
      </div>

      {/* Responsive View Splitter Container */}
      <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0 overflow-y-auto lg:overflow-hidden dashboard-scrolltrack">
        
        {/* LEFT COMPONENT: Fixed Subject Context Hub Card */}
        <div className="w-full lg:w-[340px] xl:w-[360px] h-fit lg:h-full flex-shrink-0">
          <div className="bg-[#16171d] rounded-xl border border-gray-800/80 shadow-2xl h-fit flex flex-col overflow-hidden">
            
            {/* Subject Feature Banner */}
            <div className="relative h-36 xl:h-40 w-full bg-gray-900 flex-shrink-0">
              <img 
                src={subjectData.sub_image} 
                alt={subjectData.sub_name} 
                className="object-cover w-full h-full opacity-75"
              />
              <div className="absolute top-2.5 right-2.5 bg-blue-600/90 backdrop-blur-sm text-[10px] px-2.5 py-1 font-semibold rounded shadow-md">
                {subjectData.total_chapter} Modules
              </div>
            </div>

            {/* Subject Overview Payload Container */}
            <div className="p-4 flex flex-col justify-between flex-1 min-h-0 overflow-y-auto dashboard-scrolltrack">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-blue-400 block mb-1">Subject Objectives</span>
                <p className="text-xs text-gray-400 leading-relaxed mb-4">
                  {subjectData.desc}
                </p>
              </div>

              <div>
                {/* Meta Attributes Panel */}
                <div className="grid grid-cols-2 gap-3 py-3 my-2 border-t border-b border-gray-800/80 text-[11px] text-gray-400">
                  <div>
                    <span className="block text-gray-500 uppercase tracking-wider text-[9px] mb-0.5">Assigned Teacher</span>
                    <span className="text-gray-200 font-medium block truncate">
                      {subjectData.teacher.replace('teacher_', '').toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <span className="block text-gray-500 uppercase tracking-wider text-[9px] mb-0.5">Available Content</span>
                    <span className="text-blue-400 font-bold">
                      {subjectData.chapters.length} / {subjectData.total_chapter} Chapters
                    </span>
                  </div>
                </div>

                {/* Back to Course Action */}
                <button className="w-full py-2.5 text-xs font-semibold text-gray-300 bg-[#242631] hover:bg-[#2d303e] hover:text-white transition rounded-lg border border-gray-800/40">
                  &larr; Back to Program List
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COMPONENT: Independently Scrollable Chapters Grid */}
        <div className="flex-1 lg:h-full lg:overflow-y-auto space-y-4 dashboard-scrolltrack lg:pr-2 pb-2">
          
          {/* Chapter Dashboard Header */}
          <div className="bg-[#16171d]/60 border border-gray-800/40 rounded-xl p-3 flex items-center justify-between flex-shrink-0">
            <span className="text-xs md:text-sm font-medium text-gray-300">Subject Chapters Index</span>
            <span className="text-[11px] text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded font-semibold">
              Syllabus Timeline
            </span>
          </div>

          {/* Chapter Cards Feed Stack */}
          <div className="space-y-3">
            {subjectData.chapters.map((chapter) => {
              const isLocked = chapter.pass_status === 'locked';
              const isPass = chapter.pass_status === 'pass';
              const isRunning = chapter.pass_status === 'runing';
              const isfail = chapter.pass_status === 'fail';

              // Shared inner layout block to keep code dry
              const CardInnerContent = (
                <>
                  {/* Chapter Media Thumbnail Visual block */}
                  <div className="w-full sm:w-36 md:w-40 h-28 sm:h-auto bg-gradient-to-br from-gray-800 to-gray-900 relative flex-shrink-0">
                    <img 
                      src={chapter.ch_image} 
                      alt={chapter.name} 
                      className={`w-full h-full object-cover opacity-80 transition duration-300 ${!isLocked ? 'group-hover:scale-102' : ''}`}
                    />
                    {/* Absolute Floating Index Counter Tag */}
                    <div className="absolute bottom-2 left-2 w-6 h-6 rounded-md bg-[#0d0e12]/80 backdrop-blur-sm border border-gray-800/60 flex items-center justify-center text-xs font-bold text-blue-400">
                      {chapter.index}
                    </div>
                  </div>

                  {/* Chapter Metadata Core Details Block */}
                  <div className="p-4 flex flex-col justify-between flex-1 min-w-0">
                    
                    {/* Middle Section: Content Left, Button Center-Right */}
                    <div className="flex flex-row justify-between items-center gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between items-center gap-2 mb-1.5">
                          <span className="text-[10px] font-semibold text-blue-400 uppercase tracking-wider bg-blue-500/5 px-2 py-0.5 rounded border border-blue-500/10">
                            Chapter 0{chapter.index}
                          </span>
                          
                          {/* Dynamic Pass Status Colors (Green, Yellow, Gray) */}
                          {isPass && (
                            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                              Completed
                            </span>
                          )}
                          {isRunning && (
                            <span className="text-[10px] font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                              In Progress
                            </span>
                          )}
                          {isLocked && (
                            <span className="text-[10px] font-bold text-gray-500 bg-gray-800/50 border border-gray-700/40 px-2 py-0.5 rounded uppercase tracking-wider">
                              Locked
                            </span>
                          )}
                          {isfail && (
                            <span className="text-[10px] font-bold text-red-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                              fail
                            </span>
                          )}
                        </div>

                        <h3 className={`text-sm font-bold text-white mb-1 transition truncate ${!isLocked ? 'group-hover:text-blue-400' : ''}`}>
                          {chapter.name}
                        </h3>
                        <p className="text-[11px] leading-relaxed text-gray-400 line-clamp-2">
                          {chapter.desc}
                        </p>
                      </div>

                      {/* Center-Right Positioned Button Section */}
                      <div className="flex-shrink-0">
                        {!isLocked && (
                          <Link 
                            to={`/student/dashbord/myCourse/chapter/${chapter.id}/startTest`} 
                            onClick={(e) => e.stopPropagation()} 
                            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition cursor-pointer border-0 shadow-lg shadow-blue-600/10 inline-block"
                          >
                            Start Test
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Operational Interactive Action Row */}
                    <div className="mt-4 pt-2 border-t border-gray-800/40 flex items-center justify-between text-[10px]">
                      <span className="text-gray-500 flex items-center gap-1">
                        <span className={`w-1.5 h-1.5 rounded-full inline-block ${isLocked ? 'bg-gray-600' : 'bg-blue-500 animate-pulse'}`}></span> 
                        {isLocked ? 'Locked' : 'Ready to Stream'}
                      </span>
                      {!isLocked && (
                        <button className="text-blue-400 font-semibold group-hover:underline cursor-pointer bg-transparent border-0 p-0 flex items-center gap-0.5">
                          Launch Chapter Study &rarr;
                        </button>
                      )}
                    </div>
                  </div>
                </>
              );

              // Conditional Container wrapping rendering setup
              if (isLocked) {
                return (
                  <div 
                    key={chapter.id} 
                    className="flex flex-col sm:flex-row bg-[#16171d] rounded-xl border border-gray-800/40 opacity-55 overflow-hidden select-none"
                  >
                    {CardInnerContent}
                  </div>
                );
              }

              return (
                <Link 
                  key={chapter.id} 
                  to={`/student/dashbord/myCourse/chapter/${chapter.id}`} 
                  className="flex flex-col sm:flex-row bg-[#16171d] rounded-xl border border-gray-800/60 hover:border-blue-500/30 transition overflow-hidden group"
                >
                  {CardInnerContent}
                </Link>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
};

export default SubjectDetails;