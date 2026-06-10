import React, { useState } from 'react';
import { 
  FiEdit, FiUsers, FiBook, FiDollarSign, FiCheckCircle, 
  FiClock, FiCalendar, FiUser, FiArrowLeft, FiMoreHorizontal,
  FiFileText, FiPieChart, FiMessageSquare, FiActivity
} from 'react-icons/fi';

const CourseDetails = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Static Dummy Data
  const courseData = {
    title: "Mastering React & Tailwind CSS",
    description: "A comprehensive guide to building high-performance, modern web applications using the latest industry standards. This course covers everything from core hooks to advanced deployment strategies.",
    status: "active",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
    headTeacher: "Raman Kumar",
    duration: "12 Weeks",
    fee: "₹4,999",
    createdBy: "Admin Root",
    createdDate: "Oct 12, 2025",
    stats: [
      { label: 'Total Students', value: '1,240', icon: <FiUsers />, color: 'text-purple-500', bg: 'bg-purple-500/10' },
      { label: 'Total Subjects', value: '18', icon: <FiBook />, color: 'text-blue-500', bg: 'bg-blue-500/10' },
      { label: 'Revenue', value: '₹45.2k', icon: <FiDollarSign />, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
      { label: 'Completion Rate', value: '92%', icon: <FiCheckCircle />, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    ]
  };

  const activities = [
    { id: 1, user: "Somjeet Singh", action: "enrolled in the course", time: "2 hours ago", icon: <FiUserPlus className="text-blue-400" /> },
    { id: 2, user: "System", action: "updated curriculum subjects", time: "5 hours ago", icon: <FiFileText className="text-purple-400" /> },
    { id: 3, user: "Raman Kumar", action: "posted a new announcement", time: "1 day ago", icon: <FiMessageSquare className="text-emerald-400" /> },
  ];

  return (
    <div className="min-h-screen p-4 lg:p-8 text-gray-100" style={{ backgroundColor: '#0f0f12' }}>
      {/* Top Navigation */}
      <div className="flex items-center gap-4 mb-6">
        <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400">
          <FiArrowLeft size={20} />
        </button>
        <span className="text-gray-500">Back to Courses</span>
      </div>

      {/* 1. Course Hero Section */}
      <div className="bg-[#16161e] rounded-3xl border border-gray-800/50 overflow-hidden mb-8 shadow-2xl">
        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-1/3 h-64 lg:h-auto overflow-hidden">
            <img src={courseData.image} alt={courseData.title} className="w-full h-full object-cover" />
          </div>
          <div className="p-6 lg:p-10 lg:w-2/3 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                {courseData.status}
              </span>
              <span className="text-gray-500 text-sm">Course ID: #LMS-7721</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold mb-4">{courseData.title}</h1>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-2xl">{courseData.description}</p>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/20">
                <FiEdit size={18} /> Edit Course
              </button>
              <button className="p-2.5 border border-gray-700 rounded-xl hover:bg-gray-800 transition-all">
                <FiMoreHorizontal size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {courseData.stats.map((stat, idx) => (
          <div key={idx} className="bg-[#16161e] p-6 rounded-2xl border border-gray-800/50">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} text-xl shadow-inner`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-2xl font-bold text-gray-100">{stat.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Information & Tabs */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* 3. Information Section */}
          <div className="bg-[#16161e] p-6 rounded-2xl border border-gray-800/50">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <FiFileText className="text-indigo-500" /> Essential Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-10">
              <div className="flex items-center gap-3">
                <FiUser className="text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500 uppercase">Head Teacher</p>
                  <p className="font-semibold">{courseData.headTeacher}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiClock className="text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500 uppercase">Duration</p>
                  <p className="font-semibold">{courseData.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiDollarSign className="text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500 uppercase">Course Fee</p>
                  <p className="font-semibold text-indigo-400">{courseData.fee}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FiCalendar className="text-gray-500" />
                <div>
                  <p className="text-xs text-gray-500 uppercase">Created Date</p>
                  <p className="font-semibold">{courseData.createdDate}</p>
                </div>
              </div>
            </div>
          </div>

          {/* 4. Tabs Section */}
          <div className="bg-[#16161e] rounded-2xl border border-gray-800/50 overflow-hidden">
            <div className="flex border-b border-gray-800/50 bg-[#1c1c24]/50">
              {['overview', 'subjects', 'students', 'analytics'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-4 text-sm font-bold uppercase tracking-wider transition-all relative ${
                    activeTab === tab ? 'text-indigo-500' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-indigo-500 rounded-t-full shadow-[0_-4px_10px_rgba(99,102,241,0.5)]"></div>
                  )}
                </button>
              ))}
            </div>
            <div className="p-8 min-h-[200px]">
              {activeTab === 'overview' && (
                <div className="animate-fadeIn">
                  <h4 className="text-xl font-bold mb-4">Course Curriculum Overview</h4>
                  <p className="text-gray-400 leading-relaxed">
                    This section details the primary learning objectives. Students will start with the fundamentals of modern JavaScript before moving into advanced React patterns and Tailwind CSS optimizations.
                  </p>
                </div>
              )}
              {activeTab === 'subjects' && <div className="text-gray-500 italic">Subject list content will load here...</div>}
              {activeTab === 'students' && <div className="text-gray-500 italic">Enrolled students directory loading...</div>}
              {activeTab === 'analytics' && <div className="text-gray-500 italic">Performance charts generating...</div>}
            </div>
          </div>
        </div>

        {/* Right Column: Activity Timeline */}
        <div className="lg:col-span-1">
          <div className="bg-[#16161e] p-6 rounded-2xl border border-gray-800/50 sticky top-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <FiActivity className="text-indigo-500" /> Recent Activity
              </h3>
              <button className="text-xs text-indigo-400 hover:underline">View All</button>
            </div>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-gray-800 before:via-gray-800 before:to-transparent">
              {activities.map((activity) => (
                <div key={activity.id} className="relative flex items-start gap-4">
                  <div className="absolute left-0 w-10 h-10 rounded-full bg-[#1c1c24] border border-gray-800 flex items-center justify-center z-10 shadow-xl">
                    {activity.icon}
                  </div>
                  <div className="pl-12">
                    <p className="text-sm text-gray-200">
                      <span className="font-bold text-white">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-tight font-medium">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Icon for Timeline (missing in imports above)
const FiUserPlus = ({className}) => (
  <svg className={className} stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" height="1em" width="1em"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>
);

export default CourseDetails;