import React, { useState } from 'react';
import { 
  FiCheckCircle, FiXCircle, FiEye, FiSearch, 
  FiClock, FiAlertCircle, FiCheck, FiX, 
  FiFilter, FiInbox, FiTrendingUp 
} from 'react-icons/fi';

const CourseApproval = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [modalType, setModalType] = useState(""); // "approve" or "reject"
  const [search, setSearch] = useState("");

  // Static Dummy Data
  const pendingCourses = [
    { id: 101, title: "Advanced Neural Networks", author: "Dr. Arjan Singh", date: "Oct 24, 2025", status: "pending", image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=100&q=80" },
    { id: 102, title: "Modern English Phonetics", author: "Sarah Jenkins", date: "Oct 25, 2025", status: "pending", image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=100&q=80" },
    { id: 103, title: "Cyber Security Fundamentals", author: "Vikram Singh", date: "Oct 26, 2025", status: "pending", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100&q=80" },
  ];

  const stats = [
    { label: 'Pending Review', value: '12', icon: <FiClock />, color: 'from-amber-500 to-orange-600' },
    { label: 'Approved Today', value: '28', icon: <FiCheckCircle />, color: 'from-emerald-500 to-teal-600' },
    { label: 'Rejected', value: '04', icon: <FiXCircle />, color: 'from-rose-500 to-pink-600' },
    { label: 'Avg. Review Time', value: '4.2h', icon: <FiTrendingUp />, color: 'from-indigo-500 to-blue-600' },
  ];

  const openActionModal = (course, type) => {
    setSelectedCourse(course);
    setModalType(type);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen p-4 lg:p-8 text-gray-100" style={{ backgroundColor: '#0f0f12' }}>
      
      {/* 1. Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Course Approvals</h1>
        <p className="text-gray-400 mt-1 text-sm">Review and manage content submissions from your teaching staff.</p>
      </div>

      {/* 2. Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-[#16161e] p-6 rounded-2xl border border-gray-800/50 relative overflow-hidden group">
            <div className="flex justify-between items-center relative z-10">
              <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1 tracking-tight">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white text-xl shadow-lg shadow-black/40`}>
                {stat.icon}
              </div>
            </div>
            {/* Subtle background decoration */}
            <div className={`absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-br ${stat.color} opacity-[0.03] rounded-full blur-2xl group-hover:opacity-10 transition-opacity`}></div>
          </div>
        ))}
      </div>

      {/* 3. Filter & Table Container */}
      <div className="bg-[#16161e] rounded-3xl border border-gray-800/50 shadow-2xl overflow-hidden">
        
        {/* Search Bar */}
        <div className="p-5 border-b border-gray-800/50 flex flex-col md:flex-row gap-4 justify-between items-center bg-[#1c1c24]/30">
          <div className="relative w-full md:w-96">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search by course title or author..." 
              className="w-full bg-[#1c1c24] border-0 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 text-gray-200 outline-none"
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white px-4 py-2 rounded-lg bg-[#1c1c24] transition-all">
            <FiFilter /> Filter Status
          </button>
        </div>

        {/* 4. Approval Table */}
        <div className="overflow-x-auto">
          {pendingCourses.length > 0 ? (
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#1c1c24]/50 text-gray-500 text-[10px] uppercase tracking-widest font-black">
                <tr>
                  <th className="px-6 py-4">Course Details</th>
                  <th className="px-6 py-4">Submitted By</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/50">
                {pendingCourses
                  .filter(c => c.title.toLowerCase().includes(search.toLowerCase()))
                  .map((course) => (
                  <tr key={course.id} className="hover:bg-gray-800/10 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <img src={course.image} alt="" className="w-12 h-10 rounded-lg object-cover ring-1 ring-gray-700" />
                        <div>
                          <p className="font-semibold text-gray-200 text-sm group-hover:text-indigo-400 transition-colors">{course.title}</p>
                          <p className="text-[10px] text-gray-500 font-mono mt-0.5 uppercase tracking-tighter">ID: #{course.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gray-800 flex items-center justify-center text-[10px] font-bold text-indigo-400 border border-gray-700">
                          {course.author.charAt(0)}
                        </div>
                        <span className="text-sm text-gray-300 font-medium">{course.author}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-gray-400 font-medium">
                      {course.date}
                    </td>
                    <td className="px-6 py-5">
                      <span className="flex items-center gap-1.5 text-amber-500 bg-amber-500/5 px-3 py-1 rounded-full border border-amber-500/10 text-[10px] font-bold uppercase tracking-widest w-fit">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                        {course.status}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex justify-center gap-2">
                        <button title="View Details" className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all"><FiEye size={18} /></button>
                        <button 
                          onClick={() => openActionModal(course, "approve")}
                          title="Approve" 
                          className="p-2 text-emerald-500 hover:bg-emerald-500/10 rounded-lg transition-all"
                        >
                          <FiCheck size={18} />
                        </button>
                        <button 
                          onClick={() => openActionModal(course, "reject")}
                          title="Reject" 
                          className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"
                        >
                          <FiX size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            /* 5. Empty State UI */
            <div className="py-24 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-[#1c1c24] rounded-full flex items-center justify-center mb-4 border border-gray-800 text-gray-600">
                <FiInbox size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-200">No Pending Approvals</h3>
              <p className="text-gray-500 text-sm max-w-xs mt-2">All course submissions have been reviewed. New requests will appear here.</p>
            </div>
          )}
        </div>
      </div>

      {/* 6. Confirmation Modal UI */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-[#16161e] w-full max-w-md rounded-3xl border border-gray-800 shadow-3xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-8 text-center">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 ${
                modalType === 'approve' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
              }`}>
                {modalType === 'approve' ? <FiCheck size={32} /> : <FiAlertCircle size={32} />}
              </div>
              <h3 className="text-2xl font-bold mb-2">
                {modalType === 'approve' ? 'Approve Course?' : 'Reject Submission?'}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                You are about to {modalType} <span className="text-white font-semibold">"{selectedCourse?.title}"</span>. 
                {modalType === 'approve' ? ' This will make the course visible to students.' : ' Please provide a reason for the author.'}
              </p>

              {modalType === 'reject' && (
                <textarea 
                  placeholder="Reason for rejection..." 
                  className="w-full mt-6 bg-[#0f0f12] border border-gray-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-rose-500 outline-none text-gray-300 min-h-[100px]"
                ></textarea>
              )}

              <div className="flex gap-4 mt-8">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-grow bg-gray-800 hover:bg-gray-700 py-3 rounded-2xl font-bold transition-all text-sm"
                >
                  Cancel
                </button>
                <button 
                  className={`flex-grow py-3 rounded-2xl font-bold transition-all text-sm shadow-lg ${
                    modalType === 'approve' 
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-500/20' 
                    : 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-500/20'
                  }`}
                >
                  Confirm {modalType === 'approve' ? 'Approval' : 'Rejection'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseApproval;