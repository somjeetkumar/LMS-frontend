import React, { useState } from 'react';
import { 
  FiUserPlus, FiBookOpen, FiUser, FiMail, 
  FiStar, FiAward, FiArrowLeft, FiCheck, 
  FiChevronDown, FiInfo, FiActivity 
} from 'react-icons/fi';

const AssignHeadTeacher = () => {
  const [selectedTeacher, setSelectedTeacher] = useState(null);

  // Static Data for Course
  const courseInfo = {
    title: "Mastering React & Tailwind CSS",
    id: "CRS-2025-01",
    category: "Web Development",
    currentTeacher: "Not Assigned",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80"
  };

  // Static Data for Teachers List
  const teachers = [
    { 
      id: 1, 
      name: 'Raman Kumar', 
      email: 'raman.dev@abaenglish.com', 
      exp: '8+ Years', 
      courses: 12, 
      rating: 4.9, 
      specialization: 'Frontend Architecture',
      avatar: 'https://ui-avatars.com/api/?name=Raman+Kumar&background=6366f1&color=fff'
    },
    { 
      id: 2, 
      name: 'Somjeet Singh', 
      email: 'somjeet.s@abaenglish.com', 
      exp: '5 Years', 
      courses: 8, 
      rating: 4.7, 
      specialization: 'Full Stack Development',
      avatar: 'https://ui-avatars.com/api/?name=Somjeet+Singh&background=8b5cf6&color=fff'
    },
    { 
      id: 3, 
      name: 'Anjali Sharma', 
      email: 'anjali.teacher@abaenglish.com', 
      exp: '6+ Years', 
      courses: 15, 
      rating: 5.0, 
      specialization: 'UI/UX Design',
      avatar: 'https://ui-avatars.com/api/?name=Anjali+Sharma&background=ec4899&color=fff'
    }
  ];

  return (
    <div className="min-h-screen p-4 lg:p-8 text-gray-100" style={{ backgroundColor: '#0f0f12' }}>
      
      {/* Breadcrumbs & Header */}
      <div className="flex items-center gap-4 mb-8">
        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400">
          <FiArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Assign Head Teacher</h1>
          <p className="text-gray-500 text-sm">Select a qualified lead instructor for this curriculum.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Course & Selection (7 Cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Course Info Card */}
          <div className="bg-[#16161e] p-6 rounded-3xl border border-gray-800/50 shadow-xl">
            <div className="flex gap-6 items-center">
              <img src={courseInfo.image} alt="" className="w-24 h-24 rounded-2xl object-cover ring-2 ring-gray-800" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-500 bg-indigo-500/10 px-2 py-1 rounded">Course Target</span>
                <h2 className="text-xl font-bold mt-2">{courseInfo.title}</h2>
                <div className="flex gap-4 mt-2 text-sm text-gray-400">
                  <span className="flex items-center gap-1"><FiBookOpen size={14}/> {courseInfo.category}</span>
                  <span className="flex items-center gap-1 font-mono text-xs">ID: {courseInfo.id}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 p-4 rounded-2xl bg-[#1c1c24]/50 border border-dashed border-gray-700 flex justify-between items-center">
              <span className="text-sm text-gray-400">Current Assignment:</span>
              <span className="text-sm font-semibold text-rose-400">{courseInfo.currentTeacher}</span>
            </div>
          </div>

          {/* Teacher Selection Dropdown */}
          <div className="bg-[#16161e] p-6 rounded-3xl border border-gray-800/50 shadow-xl">
            <label className="text-xs font-bold text-gray-500 uppercase mb-4 block tracking-widest">Available Lead Instructors</label>
            <div className="relative">
              <select 
                className="w-full bg-[#1c1c24] border border-gray-800 rounded-2xl py-4 px-5 text-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 appearance-none cursor-pointer transition-all"
                onChange={(e) => setSelectedTeacher(teachers.find(t => t.id === parseInt(e.target.value)))}
              >
                <option value="">Choose a teacher...</option>
                {teachers.map(t => (
                  <option key={t.id} value={t.id}>{t.name} — {t.specialization}</option>
                ))}
              </select>
              <FiChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            </div>
            
            <div className="mt-6 flex items-start gap-3 p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10">
              <FiInfo className="text-blue-500 mt-0.5" />
              <p className="text-xs text-gray-400 leading-relaxed">
                Assigning a Head Teacher grants them permission to manage subjects, enrollments, and analytics for this course.
              </p>
            </div>
          </div>

          <button 
            disabled={!selectedTeacher}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg ${
              selectedTeacher 
              ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20 active:scale-[0.98]' 
              : 'bg-gray-800 text-gray-500 cursor-not-allowed'
            }`}
          >
            <FiCheck /> Confirm Assignment
          </button>
        </div>

        {/* Right Column: Teacher Preview (5 Cols) */}
        <div className="lg:col-span-5">
          <div className="sticky top-8">
            <div className="bg-gradient-to-br from-[#1c1c24] to-[#16161e] rounded-3xl border border-gray-800/50 overflow-hidden shadow-2xl">
              
              {/* Profile Background Header */}
              <div className="h-24 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border-b border-gray-800"></div>
              
              <div className="px-8 pb-8 -mt-12">
                {selectedTeacher ? (
                  <div className="animate-fadeIn">
                    <div className="relative inline-block">
                      <img 
                        src={selectedTeacher.avatar} 
                        className="w-24 h-24 rounded-3xl object-cover ring-4 ring-[#16161e] shadow-2xl"
                        alt="" 
                      />
                      <div className="absolute -bottom-1 -right-1 bg-emerald-500 p-1.5 rounded-lg border-2 border-[#16161e]">
                        <FiCheck className="text-white text-xs" />
                      </div>
                    </div>

                    <div className="mt-4">
                      <h3 className="text-2xl font-bold">{selectedTeacher.name}</h3>
                      <p className="text-indigo-400 font-medium">{selectedTeacher.specialization}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-8">
                      <div className="bg-[#0f0f12]/50 p-4 rounded-2xl border border-gray-800">
                        <FiAward className="text-amber-500 mb-2" />
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Experience</p>
                        <p className="font-bold">{selectedTeacher.exp}</p>
                      </div>
                      <div className="bg-[#0f0f12]/50 p-4 rounded-2xl border border-gray-800">
                        <FiActivity className="text-blue-500 mb-2" />
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter">Courses</p>
                        <p className="font-bold">{selectedTeacher.courses} Projects</p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      <div className="flex items-center gap-3 text-gray-400 text-sm">
                        <FiMail className="text-gray-600" /> {selectedTeacher.email}
                      </div>
                      <div className="flex items-center gap-3 text-gray-400 text-sm">
                        <FiStar className="text-amber-400" /> {selectedTeacher.rating} Rating (Certified Lead)
                      </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-gray-800 flex justify-between items-center text-xs text-gray-500">
                      <span>Verified ABA Staff Member</span>
                      <span className="px-2 py-1 bg-gray-800 rounded">Lead Level 4</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-20 flex flex-col items-center opacity-40">
                    <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mb-4">
                      <FiUser size={32} />
                    </div>
                    <p className="text-sm italic">Select a teacher to preview <br/> their professional profile.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AssignHeadTeacher;