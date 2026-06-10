import React, { useContext, useEffect, useState } from 'react';
import { CourseContext } from './CourseContextStore';
import { useNavigate } from 'react-router-dom';

const CreateCourse = () => {
    const navigate = useNavigate()

  const {
    createCourse,
    deleteCourse,
    getHeadTeacher,
    loading
  } = useContext(CourseContext);

  const [previewImage, setPreviewImage] = useState(null);

  const [headTeacher, setHeadTeacher] = useState([]);

  const [formData, setFormData] = useState({
    title: '',
    desc: '',
    duration: '',
    fee: '',
    M_teacher: '',
    course_image: null,
  });


  // =========================
  // GET HEAD TEACHERS
  // =========================

  useEffect(() => {

    const fetchTeacher = async () => {

      const data = await getHeadTeacher();

      if (data) {
        setHeadTeacher(data);
      }
    };

    fetchTeacher();

  }, []);



  // =========================
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };



  // =========================
  // HANDLE IMAGE
  // =========================

  const handleImageChange = (e) => {

    const file = e.target.files[0];

    if (file) {

      setPreviewImage(URL.createObjectURL(file));

      setFormData(prev => ({
        ...prev,
        course_image: file
      }));
    }
  };



  // =========================
  // CREATE COURSE
  // =========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const sendData = new FormData();

      sendData.append("title", formData.title);
      sendData.append("desc", formData.desc);
      sendData.append("duration", formData.duration);
      sendData.append("fee", formData.fee);
      sendData.append("M_teacher", formData.M_teacher);

      if (formData.course_image) {
        sendData.append("course_image", formData.course_image);
      }

      await createCourse(sendData);

      alert("Course Created Successfully");

      setFormData({
        title: '',
        desc: '',
        duration: '',
        fee: '',
        M_teacher: '',
        course_image: null,
      });
      navigate('/admin/course/allCourse')

      setPreviewImage(null);

    } catch (error) {

      console.log(error);
    }
  };



  // =========================
  // DELETE COURSE
  // =========================

  const handleDelete = async () => {

    const courseId = prompt("Enter Course ID to Delete");

    if (!courseId) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    const success = await deleteCourse(courseId);

    if (success) {
      alert("Course Deleted Successfully");
    } else {
      alert("Delete Failed");
    }
  };



  const inputStyle =
    "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-300";

  const labelStyle =
    "block text-sm font-medium text-gray-400 mb-2 ml-1";



  return (

    <div className="p-6 lg:p-10 min-h-screen bg-[#0a0a0f]">

      {/* Header */}
      <div className="max-w-5xl mx-auto mb-8 flex justify-between items-end">

        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Create New Course
          </h1>

          <p className="text-gray-400 mt-1">
            Setup a new curriculum for your students.
          </p>
        </div>

        {/* Delete Button */}
        <button
          onClick={handleDelete}
          className="px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-semibold transition-all"
        >
          Delete Course
        </button>
      </div>



      {/* Main Card */}
      <div className="max-w-5xl mx-auto bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl backdrop-blur-sm">

        <form
          onSubmit={handleSubmit}
          className="p-8 lg:p-12"
        >

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* LEFT SIDE */}
            <div className="lg:col-span-4 space-y-8">

              {/* Image Upload */}
              <div>

                <label className={labelStyle}>
                  Course Cover Image
                </label>

                <div className="relative group cursor-pointer">

                  <div className={`aspect-video w-full rounded-3xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center overflow-hidden transition-all group-hover:border-purple-500/50 ${previewImage
                    ? 'border-none'
                    : 'bg-white/5'
                    }`}>

                    {previewImage ? (

                      <img
                        src={previewImage}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />

                    ) : (

                      <div className="text-center p-5">

                        <span className="text-4xl mb-2 block">
                          🖼️
                        </span>

                        <p className="text-xs text-gray-500 uppercase tracking-widest">
                          Click to upload
                        </p>
                      </div>
                    )}

                    <input
                      type="file"
                      onChange={handleImageChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      accept="image/*"
                    />
                  </div>
                </div>
              </div>
            </div>



            {/* RIGHT SIDE */}
            <div className="lg:col-span-8 space-y-6">

              {/* TITLE */}
              <div>

                <label className={labelStyle}>
                  Course Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Python for Beginners"
                  className={inputStyle}
                  required
                />
              </div>



              {/* DESCRIPTION */}
              <div>

                <label className={labelStyle}>
                  Full Description
                </label>

                <textarea
                  name="desc"
                  value={formData.desc}
                  onChange={handleChange}
                  rows="4"
                  placeholder="What will students learn?"
                  className={`${inputStyle} resize-none`}
                  required
                />
              </div>



              {/* DURATION + FEE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div>

                  <label className={labelStyle}>
                    Duration
                  </label>

                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="3 Month"
                    className={inputStyle}
                  />
                </div>

                <div>

                  <label className={labelStyle}>
                    Course Fee
                  </label>

                  <input
                    type="number"
                    name="fee"
                    value={formData.fee}
                    onChange={handleChange}
                    placeholder="2999"
                    className={inputStyle}
                  />
                </div>
              </div>



              {/* HEAD TEACHER */}
              <div>

                <label className={labelStyle}>
                  Head Teacher
                </label>

                <select
                  name="M_teacher"
                  value={formData.M_teacher}
                  onChange={handleChange}
                  className={inputStyle}
                >

                  <option value="">
                    Select Head Teacher
                  </option>

                  {headTeacher.map((teacher) => (

                    <option
                      key={teacher.id}
                      value={teacher.id}
                      className="bg-[#0a0a0f]"
                    >
                      {teacher.username}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>



          {/* BUTTONS */}
          <div className="mt-12 flex items-center justify-end gap-4 border-t border-white/5 pt-8">

            <button
              type="button"
              className="px-8 py-3 rounded-2xl text-gray-400 font-medium hover:bg-white/5 transition-all"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-10 py-3 rounded-2xl bg-purple-600 text-white font-bold shadow-lg shadow-purple-500/20 hover:bg-purple-700 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
            >
              {
                loading
                  ? "Creating..."
                  : "Create Course"
              }
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;