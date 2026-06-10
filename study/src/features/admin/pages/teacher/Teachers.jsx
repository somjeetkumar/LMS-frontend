// import React, { useEffect, useState } from 'react'
// import { useTeacherContext } from './TeacherContext'
// import { FiEdit2, FiTrash2, FiSearch, FiMoreVertical } from 'react-icons/fi'; // Install react-icons

// export default function Teachers() {
//   const [teachers,setTeacher] = useState([])
//   const {listTeacher}=useTeacherContext()

//   useEffect(() => {
//     const teacherList = async() => {

//       const res = await listTeacher()
      
//       setTeacher(res.data)
//     }
//     teacherList()
//   }, [])
  
// const [search, setSearch] = useState("");

//   return (
//     <div className="p-4" style={{ backgroundColor: '#0f0f12', minHeight: '100vh', color: '#fff' }}>
//       {/* Header Section */}
//       {/* <div className="d-flex justify-content-between align-items-center mb-4">
//         <div>
//           <h2 className="fw-bold mb-1">Teacher Management</h2>
//           <p className="text-muted small">Manage and monitor your staff roles and permissions</p>
//         </div>
        
//         <div className="position-relative" style={{ width: '300px' }}>
//           <FiSearch className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
//           <input 
//             type="text" 
//             className="form-control ps-5 border-0 text-white" 
//             style={{ backgroundColor: '#1c1c24', borderRadius: '12px', height: '45px' }}
//             placeholder="Search teachers..."
//             onChange={(e) => setSearch(e.target.value)}
//           />
//         </div>
//       </div> */}

//       {/* Modern Table Container */}
//       <div className="card border-0 shadow-lg" style={{ backgroundColor: '#16161e', borderRadius: '20px', overflow: 'hidden' }}>
//         <div className="table-responsive">
//           <table className="table w-full  table-dark table-auto table-hover mb-0 align-middle">
//             <thead>
//               <tr style={{ backgroundColor: '#1c1c24' }}>
//                 {/* <th className="border-0 ps-4 py-3 text-uppercase small fw-bold text-muted">ID</th> */}
//                 <th className="border-0 py-3 text-uppercase small fw-bold text-muted">Member</th>
//                 <th className="border-0 py-3 text-uppercase small fw-bold text-muted">Email</th>
//                 <th className="border-0 py-3 text-uppercase small fw-bold text-muted">Role</th>
//                 <th className="border-0 py-3 text-center text-uppercase small fw-bold text-muted">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {teachers.filter(t => t.username.includes(search)).map((teacher) => (
//                 <tr key={teacher.id} style={{ borderBottom: '1px solid #23232d' }} className='hover:bg-gray-800/20 transition-colors group'>
//                   {/* <td className="ps-4 text-muted small">#{teacher.id}</td> */}
//                   <td className="py-3 text-center   ">
//                     <div className="d-flex align-items-center">
//                       {/* <div 
//                         className="rounded-circle d-flex align-items-center justify-content-center me-3"
//                         style={{ 
//                           width: '42px', height: '42px', 
//                           background: 'linear-gradient(135deg, #6e3ff3 0%, #a445ed 100%)',
//                           fontSize: '14px', fontWeight: 'bold'
//                         }}
//                       >
//                         {teacher.username.substring(0, 2).toUpperCase()}
//                       </div> */}
//                       <div>
//                         <div className="fw-bold">{teacher.username}</div>
//                       </div>
//                     </div>
//                   </td>
//                     <td className="py-3 text-center   ">
//                     <div className="d-flex align-items-center">
                   
//                       <div>
//                         <div className="fw-bold">{teacher.email}</div>
//                       </div>
//                     </div>
//                   </td>
//                   <td className=' text-center   '>
//                     <span 
//                       className="badge py-2 px-3"
//                       style={{ 
//                         backgroundColor: teacher.role === 'head_teacher' ? 'rgba(255, 71, 87, 0.1)' : 'rgba(46, 213, 115, 0.1)',
//                         color: teacher.role === 'head_teacher' ? '#ff4757' : '#2ed573',
//                         borderRadius: '8px',
//                         border: `1px solid ${teacher.role === 'head_teacher' ? 'rgba(255, 71, 87, 0.2)' : 'rgba(46, 213, 115, 0.2)'}`
//                       }}
//                     >
//                       {teacher.role.replace('_', ' ').toUpperCase()}
//                     </span>
//                   </td>
//                   <td className="text-center   ">
//                     <div className="d-flex justify-content-center gap-2">
//                       <button className="btn btn-sm text-white-50 border-0 p-2 action-btn"><FiEdit2 /></button>
//                       <button className="btn btn-sm text-danger border-0 p-2 action-btn"><FiTrash2 /></button>
//                       <button className="btn btn-sm text-white-50 border-0 p-2 action-btn"><FiMoreVertical /></button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };



import React, { useEffect, useState } from 'react';
import { useTeacherContext } from './TeacherContext';
import { 
  FiSearch, FiPlus, FiUsers, FiUserCheck, 
  FiShield, FiStar, FiEdit, FiTrash2, 
  FiEye, FiMoreVertical 
} from 'react-icons/fi';

export default function Teachers() {
  const [teachers, setTeacher] = useState([]);
  const { listTeacher } = useTeacherContext();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const teacherList = async () => {
      const res = await listTeacher();
      setTeacher(res.data);
    };
    teacherList();
  }, [listTeacher]);

  // Derived Stats based on your teacher data
  const totalTeachers = teachers.length;
  const headTeachers = teachers.filter(t => t.role === 'head_teacher').length;

  const stats = [
    { label: 'Total Staff', value: totalTeachers, icon: <FiUsers />, color: 'from-purple-600 to-indigo-600' },
    { label: 'Head Teachers', value: headTeachers, icon: <FiShield />, color: 'from-blue-500 to-cyan-500' },
    { label: 'Active Teachers', value: totalTeachers - headTeachers, icon: <FiUserCheck />, color: 'from-emerald-500 to-teal-500' },
    { label: 'Top Rated', value: '12', icon: <FiStar />, color: 'from-pink-500 to-rose-500' },
  ];

  return (
    <div className="min-h-screen p-4 lg:p-8 text-gray-100" style={{ backgroundColor: '#0f0f12' }}>
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Teacher Management</h1>
          <p className="text-gray-400 mt-1">Manage and monitor your staff roles and permissions.</p>
        </div>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/20">
          <FiPlus /> Add New Teacher
        </button>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-[#16161e] p-6 rounded-2xl border border-gray-800/50 hover:border-gray-700 transition-all">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white text-xl shadow-lg`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-[#16161e] p-4 rounded-t-2xl border-x border-t border-gray-800/50 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search by username or email..." 
            className="w-full bg-[#1c1c24] border-0 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 text-gray-200 outline-none transition-all"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full md:w-auto">
          <select className="bg-[#1c1c24] border-0 rounded-xl py-2.5 px-4 text-sm focus:ring-2 focus:ring-indigo-500 text-gray-200 outline-none cursor-pointer flex-grow">
            <option>All Roles</option>
            <option>Head Teacher</option>
            <option>Teacher</option>
          </select>
        </div>
      </div>

      {/* Large Responsive Table */}
      <div className="bg-[#16161e] rounded-b-2xl border border-gray-800/50 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-[#1c1c24] text-gray-400 text-xs uppercase tracking-wider font-bold">
              <tr>
                <th className="px-6 py-4">Member Info</th>
                <th className="px-6 py-4">Email Address</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/50">
              {teachers
                .filter(t => t.username.toLowerCase().includes(search.toLowerCase()) || t.email.toLowerCase().includes(search.toLowerCase()))
                .map((teacher) => (
                <tr key={teacher.id} className="hover:bg-gray-800/20 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg">
                        {teacher.username.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-semibold text-gray-200">{teacher.username}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400 italic">
                    {teacher.email}
                  </td>
                  <td className="px-6 py-4">
                    <span 
                      className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                        teacher.role === 'head_teacher' 
                        ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' 
                        : 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20'
                      }`}
                    >
                      {teacher.role.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button title="View" className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all"><FiEye size={18} /></button>
                      <button title="Edit" className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all"><FiEdit size={18} /></button>
                      <button title="Delete" className="p-2 text-gray-400 hover:text-rose-500 hover:bg-gray-700 rounded-lg transition-all"><FiTrash2 size={18} /></button>
                      <button title="More" className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all"><FiMoreVertical size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination UI */}
        <div className="bg-[#1c1c24] px-6 py-4 flex items-center justify-between border-t border-gray-800/50">
          <span className="text-sm text-gray-400">Total Records: {teachers.length}</span>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-[#16161e] text-gray-400 rounded-lg text-sm hover:text-white border border-gray-800 transition-all">Previous</button>
            <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold shadow-lg shadow-indigo-500/20">1</button>
            <button className="px-4 py-2 bg-[#16161e] text-gray-400 rounded-lg text-sm hover:text-white border border-gray-800 transition-all">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}