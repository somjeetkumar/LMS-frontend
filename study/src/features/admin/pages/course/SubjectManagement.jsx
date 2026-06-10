import React, { useState } from 'react';
import { 
  FiSearch, FiPlus, FiBook, FiUser, 
  FiUsers, FiClock, FiEdit, FiTrash2, 
  FiEye, FiX, FiCheckCircle, FiMoreVertical 
} from 'react-icons/fi';

const SubjectManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Static Dummy Data
  const subjects = [
    { id: 1, name: 'Advanced React Hooks', teacher: 'Raman Kumar', students: 450, duration: '4 Weeks', status: 'active' },
    { id: 2, name: 'Database Optimization', teacher: 'Somjeet Singh', students: 320, duration: '6 Weeks', status: 'active' },
    { id: 3, name: 'Tailwind CSS Mastery', teacher: 'Anjali Sharma', students: 890, duration: '3 Weeks', status: 'completed' },
    { id: 4, name: 'Node.js Architecture', teacher: 'Vikram Singh', students: 210, duration: '8 Weeks', status: 'active' },
    { id: 5, name: 'UI Patterns & UX Laws', teacher: 'Sana Khan', students: 1100, duration: '5 Weeks', status: 'active' },
  ];

  const stats = [
    { label: 'Total Subjects', value: '24', icon: <FiBook />, color: 'from-violet-600 to-purple-600' },
    { label: 'Total Enrolled', value: '2,970', icon: <FiUsers />, color: 'from-blue-600 to-cyan-600' },
    { label: 'Active Sessions', value: '18', icon: <FiCheckCircle />, color: 'from-emerald-600 to-teal-600' },
    { label: 'Avg. Duration', value: '5.2 Wks', icon: <FiClock />, color: 'from-orange-500 to-amber-500' },
  ];

  return (
    <div className="min-h-screen p-4 lg:p-8 text-gray-100 relative" style={{ backgroundColor: '#0f0f12' }}>
      
      {/* 1. Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Subject Management</h1>
          <p className="text-gray-400 mt-1">Configure and assign teachers to specific course modules.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
        >
          <FiPlus /> Add New Subject
        </button>
      </div>

      {/* 2. Subject Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-[#16161e] p-6 rounded-2xl border border-gray-800/50 group hover:border-indigo-500/50 transition-all">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white text-xl shadow-lg group-hover:scale-110 transition-transform`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Search & Filter Bar */}
      <div className="bg-[#16161e] p-4 rounded-t-2xl border-x border-t border-gray-800/50 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-grow">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search by subject name or teacher..." 
            className="w-full bg-[#1c1c24] border-0 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 text-gray-200 outline-none transition-all"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="bg-[#1c1c24] border-0 rounded-xl py-2.5 px-4 text-sm focus:ring-2 focus:ring-indigo-500 text-gray-200 outline-none cursor-pointer w-full md:w-48">
          <option>All Durations</option>
          <option>Short Term</option>
          <option>Long Term</option>
        </select>
      </div>

      {/* 4. Responsive Table */}
      <div className="bg-[#16161e] rounded-b-2xl border border-gray-800/50 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#1c1c24] text-gray-500 text-[10px] uppercase tracking-widest font-black">
              <tr>
                <th className="px-6 py-4">Subject Info</th>
                <th className="px-6 py-4">Assigned Teacher</th>
                <th className="px-6 py-4">Students</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {subjects
                .filter(s => s.name.toLowerCase().includes(search.toLowerCase()))
                .map((subject) => (
                <tr key={subject.id} className="hover:bg-gray-800/10 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center font-bold border border-indigo-500/20">
                        {subject.name.charAt(0)}
                      </div>
                      <span className="font-semibold text-gray-200 group-hover:text-indigo-400 transition-colors">{subject.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm">
                    <div className="flex items-center gap-2">
                      <FiUser className="text-gray-600" />
                      <span>{subject.teacher}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm font-medium text-gray-300">
                    {subject.students.toLocaleString()}
                  </td>
                  <td className="px-6 py-5 text-sm text-gray-500">
                    {subject.duration}
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      subject.status === 'active' 
                      ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                      : 'bg-gray-500/10 text-gray-400 border-gray-500/20'
                    }`}>
                      {subject.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all"><FiEye size={16} /></button>
                      <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all"><FiEdit size={16} /></button>
                      <button className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-500/10 rounded-lg transition-all"><FiTrash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Add Subject Modal UI */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          ></div>
          
          {/* Modal Card */}
          <div className="relative bg-[#16161e] w-full max-w-lg rounded-2xl border border-gray-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center p-6 border-b border-gray-800">
              <h3 className="text-xl font-bold">Add New Subject</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                <FiX size={24} />
              </button>
            </div>
            
            <form className="p-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Subject Name</label>
                <input type="text" placeholder="e.g. Advanced Data Structures" className="w-full bg-[#1c1c24] border border-gray-800 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Assigned Teacher</label>
                  <select className="w-full bg-[#1c1c24] border border-gray-800 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none">
                    <option>Select Teacher</option>
                    <option>Raman Kumar</option>
                    <option>Somjeet Singh</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Duration (Wks)</label>
                  <input type="number" placeholder="4" className="w-full bg-[#1c1c24] border border-gray-800 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-grow bg-gray-800 hover:bg-gray-700 py-3 rounded-xl font-bold transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-grow bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20"
                >
                  Create Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectManagement;