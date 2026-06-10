import React, { useState } from 'react'
import { useTeacherContext } from './TeacherContext';
import { useNavigate } from 'react-router-dom';

export default function CreateTeacher() {
    const navigate = useNavigate()
const [formData, setFormData] = useState({
    username: '',
    email: '',
    role: 'teacher', // default role
    password: ''
  });
  const {error,createTeacher} = useTeacherContext()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const res = await createTeacher(formData)
    
    
    if(res.status == 201){
        navigate('/admin/teacher/teacher')
    }
    // Add your API call logic here
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-white/5 border border-white/10 rounded-[2.5rem] backdrop-blur-md shadow-2xl">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white">Add New Educator</h2>
        <p className="text-gray-400 mt-2">Fill in the details to register a teacher to the ABA English portal.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Username */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="e.g. teacher_kamal"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
              required
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@gmail.com"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Role Dropdown */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Access Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full bg-[#1a1a24] border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-purple-500 transition-all appearance-none cursor-pointer"
            >
              <option value="teacher">Teacher</option>
              <option value="head_teacher">Head Teacher</option>
            </select>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Secure Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
              required
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-purple-500/20 transition-all transform hover:scale-[1.01] active:scale-[0.99]"
          >
            Create Teacher Account
          </button>
        </div>
      </form>
    </div>
  );
};

