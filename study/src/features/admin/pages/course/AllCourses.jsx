import { useEffect } from 'react';

import {
  FiSearch, FiPlus, FiBookOpen, FiUsers,
  FiActivity, FiDollarSign, FiEdit, FiTrash2,
  FiEye, FiLayers, FiUserPlus
} from 'react-icons/fi';
import { useCourse } from './useCourse';
import { Link } from 'react-router-dom';

// import { useCourse } from '../../context/CourseContext';


export default function AllCourses() {

  // ===============================
  // CONTEXT
  // ===============================
  
  const {
    courses,
    loading,
    error,
    getCourses,
    deleteCourse
  } = useCourse();


  // ===============================
  // FETCH COURSES
  // ===============================

  useEffect(() => {
    getCourses();
  }, [getCourses]);

console.log('courses-> ', courses);

  // ===============================
  // DYNAMIC STATS
  // ===============================

  const stats = [
    {
      label: 'Total Courses',
      value: courses?.length || 0,
      icon: <FiBookOpen />,
      color: 'from-purple-600 to-indigo-600'
    },

    {
      label: 'Active Courses',
      value: courses?.length || 0,
      icon: <FiActivity />,
      color: 'from-blue-500 to-cyan-500'
    },

    {
      label: 'Total Students',
      value: '0',
      icon: <FiUsers />,
      color: 'from-pink-500 to-rose-500'
    },

    {
      label: 'Revenue',
      value: '₹0',
      icon: <FiDollarSign />,
      color: 'from-emerald-500 to-teal-500'
    },
  ];


  // ===============================
  // LOADING
  // ===============================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-xl">
        Loading Courses...
      </div>
    );
  }


  // ===============================
  // ERROR
  // ===============================

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500 text-xl">
        {JSON.stringify(error)}
      </div>
    );
  }


  return (

    <div
      className="min-h-screen p-4 lg:p-8 text-gray-100"
      style={{ backgroundColor: '#0f0f12' }}
    >

      {/* ========================================= */}
      {/* HEADER */}
      {/* ========================================= */}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Course Management
          </h1>

          <p className="text-gray-400 mt-1">
            Manage, monitor, and update your LMS curriculum.
          </p>
        </div>

        <Link to={'/admin/course/create'}  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/20">
          <FiPlus />
          Create Course
        </Link>

      </div>


      {/* ========================================= */}
      {/* STATS */}
      {/* ========================================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        {stats.map((stat, idx) => (

          <div
            key={idx}
            className="bg-[#16161e] p-6 rounded-2xl border border-gray-800/50 hover:border-gray-700 transition-all group"
          >

            <div className="flex justify-between items-start">

              <div>
                <p className="text-gray-400 text-sm font-medium">
                  {stat.label}
                </p>

                <h3 className="text-2xl font-bold mt-1">
                  {stat.value}
                </h3>
              </div>

              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white text-xl shadow-lg`}>
                {stat.icon}
              </div>

            </div>

            <div className="mt-4 h-1 w-full bg-gray-800 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r ${stat.color} w-2/3`} />
            </div>

          </div>
        ))}
      </div>


      {/* ========================================= */}
      {/* SEARCH */}
      {/* ========================================= */}

      <div className="bg-[#16161e] p-4 rounded-t-2xl border-x border-t border-gray-800/50 flex flex-col md:flex-row gap-4 items-center justify-between">

        <div className="relative w-full md:w-96">

          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />

          <input
            type="text"
            placeholder="Search by course name..."
            className="w-full bg-[#1c1c24] border-0 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 text-gray-200 outline-none"
          />

        </div>

      </div>


      {/* ========================================= */}
      {/* TABLE */}
      {/* ========================================= */}

      <div className="bg-[#16161e] rounded-b-2xl border border-gray-800/50 overflow-hidden shadow-2xl">

        <div className="overflow-x-auto">

          <table className="w-full text-left border-collapse">

            <thead className="bg-[#1c1c24] text-gray-400 text-xs uppercase tracking-wider font-bold">

              <tr>
                <th className="px-6 py-4">Course Info</th>
                <th className="px-6 py-4">Head Teacher</th>
                <th className="px-6 py-4">Duration</th>
                <th className="px-6 py-4">Fee</th>
                <th className="px-6 py-4">Created By</th>
                <th className="px-6 py-4">Actions</th>
              </tr>

            </thead>


            <tbody className="divide-y divide-gray-800/50">

              {courses?.map((course) => (

                <tr
                  key={course.id}
                  className="hover:bg-gray-800/20 transition-colors group"
                >

                  {/* COURSE */}
                  <td className="px-6 py-4">

                    <div className="flex items-center gap-4">

                      <img
                        src={course.course_image}
                        alt={course.title}
                        className="w-12 h-12 rounded-lg object-cover ring-2 ring-gray-800"
                      />

                      <div>
                        <h3 className="font-semibold text-gray-200">
                          {course.title}
                        </h3>

                        <p className="text-sm text-gray-400">
                          {course.desc}
                        </p>
                      </div>

                    </div>

                  </td>


                  {/* TEACHER */}
                  <td className="px-6 py-4 text-sm text-gray-300">
                    {course.M_teacher != 'NO_HEADTEACHER'? course.M_teacher:(
                      <>
                      <p className='text-yellow-400'>No head thacher selected</p>
                      </>
                    )}
                  </td>


                  {/* DURATION */}
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {course.duration}
                  </td>


                  {/* FEE */}
                  <td className="px-6 py-4 text-sm font-bold text-indigo-400">
                    ₹{course.fee}
                  </td>


                  {/* CREATED BY */}
                  <td className="px-6 py-4 text-sm text-gray-300">
                    {course.created_by}
                  </td>


                  {/* ACTIONS */}
                  <td className="px-6 py-4">

                    <div className="flex gap-2">

                      <button
                        title="View"
                        className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all"
                      >
                        <FiEye size={18} />
                      </button>


                      <Link
                        title="Edit"
                        to={`/admin/course/edit/${course.id}`}
                        className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-lg transition-all"
                      >
                        <FiEdit size={18} />
                      </Link>
{/*  */}

                      <Link
                        title="Subjects"
                        to={`/admin/course/${course.id}/subject`}
                        className="p-2 text-gray-400 hover:text-indigo-400 hover:bg-gray-700 rounded-lg transition-all"
                      >
                        <FiLayers size={18} />
                      </Link>


                      <button
                        title="Enrollments"
                        className="p-2 text-gray-400 hover:text-blue-400 hover:bg-gray-700 rounded-lg transition-all"
                      >
                        <FiUserPlus size={18} />
                      </button>


                      <button
                        title="Delete"
                        onClick={() => deleteCourse(course.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-gray-700 rounded-lg transition-all"
                      >
                        <FiTrash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>


        {/* ========================================= */}
        {/* EMPTY STATE */}
        {/* ========================================= */}

        {courses?.length === 0 && (

          <div className="text-center py-20 text-gray-400">
            No Courses Found
          </div>

        )}

      </div>

    </div>
  );
}

