import React, { useState } from 'react';

const EnrollmentManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Dummy Student Data
  const students = [
    { id: 1, name: "Arjun Sharma", email: "arjun@example.com", date: "Oct 12, 2025", progress: 85, status: "Active", avatar: "AS" },
    { id: 2, name: "Priya Patel", email: "priya.p@example.com", date: "Nov 05, 2025", progress: 42, status: "Pending", avatar: "PP" },
    { id: 3, name: "Vikram Singh", email: "v.singh@example.com", date: "Jan 20, 2026", progress: 100, status: "Completed", avatar: "VS" },
    { id: 4, name: "Neha Gupta", email: "neha.g@example.com", date: "Feb 14, 2026", progress: 12, status: "Active", avatar: "NG" },
    { id: 5, name: "Rahul Verma", email: "rahul.v@example.com", date: "Mar 02, 2026", progress: 0, status: "Dropped", avatar: "RV" },
  ];

  const stats = [
    { label: "Total Enrolled", value: "1,240", icon: "👥", color: "from-blue-500/20" },
    { label: "Active Now", value: "856", icon: "⚡", color: "from-emerald-500/20" },
    { label: "Completion Rate", value: "78%", icon: "🏆", color: "from-purple-500/20" },
    { label: "New This Month", value: "+145", icon: "📈", color: "from-pink-500/20" },
  ];

  return (
    <div className="p-6 lg:p-10 min-h-screen bg-[#0a0a0f] text-white">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Enrollment Management</h1>
          <p className="text-gray-400 mt-1">Track student journeys, progress, and course registrations.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/10 transition-all flex items-center gap-2">
            <span>📥</span> Export CSV
          </button>
          <button className="px-5 py-2.5 bg-purple-600 rounded-xl text-sm font-bold shadow-lg shadow-purple-500/20 hover:bg-purple-700 transition-all">
            + Enroll Student
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-[2rem] relative overflow-hidden group">
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10 flex items-center gap-4">
                <div className="text-3xl">{stat.icon}</div>
                <div>
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</p>
                  <h3 className="text-2xl font-bold">{stat.value}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white/5 border border-white/10 p-4 rounded-3xl">
          <div className="relative w-full md:w-96">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
            <input 
              type="text" 
              placeholder="Search by name or email..." 
              className="w-full bg-black/20 border border-white/10 rounded-2xl py-3 pl-12 pr-4 focus:outline-none focus:border-purple-500 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto">
            <select className="bg-black/20 border border-white/10 rounded-2xl py-3 px-6 focus:outline-none cursor-pointer text-gray-400 text-sm grow md:grow-0">
              <option>All Status</option>
              <option>Active</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </div>
        </div>

        {/* Students Table */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-gray-500 text-sm uppercase tracking-widest">
                  <th className="px-8 py-6 font-semibold">Student</th>
                  <th className="px-6 py-6 font-semibold">Enrollment Date</th>
                  <th className="px-6 py-6 font-semibold">Progress</th>
                  <th className="px-6 py-6 font-semibold">Status</th>
                  <th className="px-8 py-6 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {students.length > 0 ? students.map((student) => (
                  <tr key={student.id} className="group hover:bg-white/[0.02] transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-xs ring-2 ring-white/10">
                          {student.avatar}
                        </div>
                        <div>
                          <p className="font-bold text-gray-200 group-hover:text-purple-400 transition-colors">{student.name}</p>
                          <p className="text-xs text-gray-500">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-sm text-gray-400">{student.date}</td>
                    <td className="px-6 py-5">
                      <div className="w-40">
                        <div className="flex justify-between mb-1">
                          <span className="text-[10px] text-gray-500 uppercase font-bold">{student.progress}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-purple-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.4)]" 
                            style={{ width: `${student.progress}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ring-1
                        ${student.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 ring-emerald-500/20' : 
                          student.status === 'Pending' ? 'bg-amber-500/10 text-amber-400 ring-amber-500/20' : 
                          student.status === 'Completed' ? 'bg-blue-500/10 text-blue-400 ring-blue-500/20' : 
                          'bg-red-500/10 text-red-400 ring-red-500/20'}`}>
                        {student.status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-all" title="View Details">👁️</button>
                        <button className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-all" title="Send Message">✉️</button>
                        <button className="p-2 hover:bg-red-500/10 rounded-lg text-gray-500 hover:text-red-400 transition-all" title="Remove">🗑️</button>
                      </div>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="5" className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-5xl mb-4 opacity-20">📂</span>
                        <p className="text-gray-500 font-medium">No students found matching your search.</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="p-6 border-t border-white/5 flex items-center justify-between">
            <p className="text-xs text-gray-500 uppercase font-bold">Showing 5 of 1,240 Students</p>
            <div className="flex gap-2">
              <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs disabled:opacity-30" disabled>Previous</button>
              <button className="px-4 py-2 bg-purple-600 rounded-xl text-xs font-bold">Next</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentManagement;