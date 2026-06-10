import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCourse } from "./useCourse";
import { useAuth } from "../../../../context/AuthContext";

const EditCourse = () => {
  const {
    getSingleCourse,
    singleCourse,
    getHeadTeacher,
    updateCourse,
    deleteCourse,
    loading,
    error,
  } = useCourse();
  const { user, loading: authLoading } = useAuth();
  
  
  const { id } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    
  }, [user]);
  
  
  const [formData, setFormData] = useState({
  id: id,
  title: "",
  desc: "",
  duration: "",
  fee: "",
  M_teacher: "",
  M_teacherName: "",
  course_image: null,
  status: "published",
  created_by: user?.id || "",
});
  const [previewImage, setPreviewImage] = useState(
    
  );

  
    
    
const [headTeacher,setHeadTeacher]= useState([])

  useEffect(() => {
    const fatchHeadTeacher = async ()=>{
      const teachers = await getHeadTeacher();
      setHeadTeacher(teachers || [])
    }
    fatchHeadTeacher()
  }, [getHeadTeacher])
  



  useEffect(() => {
  getSingleCourse(id);
}, [getSingleCourse, id]);

/* eslint-disable react-hooks/set-state-in-effect */
useEffect(() => {
   
  if (singleCourse) {
    setFormData({
      id: id,
      title: singleCourse.title,
      desc: singleCourse.desc,
      duration: singleCourse.duration,
      fee: singleCourse.fee,
      M_teacher: singleCourse.M_teacher_id ? String(singleCourse.M_teacher_id) : "",
      M_teacherName: singleCourse.M_teacher,
      course_image: null,
      status: singleCourse.status || "published",
      created_by: user?.id || "",
    });
    setPreviewImage(`${singleCourse?.course_image}`,)
  }
}, [singleCourse, id, user?.id]);
/* eslint-enable react-hooks/set-state-in-effect */



  const handleChange = (e) => {
    const { name, value } = e.target;
    if(name === 'M_teacher'){
      const selectedTeacher = headTeacher.find(
        (teacher) => String(teacher.id) === value
      );

      setFormData((prev) => ({
        ...prev,
        M_teacher: value,
        M_teacherName: selectedTeacher?.username || "",
      }));
      
    }else{
    setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
      setFormData((prev) => ({
        ...prev,
        course_image: file,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.id) {
      return;
    }

    const submitData = new FormData();

    
    

    submitData.append("title", formData.title);
    submitData.append("desc", formData.desc);
    submitData.append("duration", formData.duration);
    submitData.append("fee", formData.fee);
    submitData.append("M_teacher", formData.M_teacher);
    submitData.append("status", formData.status);
    submitData.append("created_by", user.id);

    if (formData.course_image) {
      submitData.append("course_image", formData.course_image);
    }
    
    
    const updatedCourse = await updateCourse(id, submitData);

    if (updatedCourse) {
      navigate("/admin/course/allCourse");
    }
  };

  const handleDelete = async () => {
    const shouldDelete = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!shouldDelete) return;

    const deleted = await deleteCourse(id);

    if (deleted) {
      navigate("/admin/course/allCourse");
    }
  };

  const selectedTeacherExists = headTeacher.some(
    (teacher) => String(teacher.id) === String(formData.M_teacher)
  );

  const inputStyle =
    "w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all duration-300";
  const labelStyle = "block text-sm font-medium text-gray-400 mb-2 ml-1";

  return (
    <div className="p-6 lg:p-10 min-h-screen bg-[#0a0a0f]">
      {/* Header with Breadcrumbs */}
      <div className="max-w-5xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-purple-400 mb-1">
            <span>Courses</span>
            <span className="text-gray-600">/</span>
            <span>Edit Course</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Edit: {formData.title}
          </h1>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 rounded-xl border border-white/10 text-gray-300 hover:bg-white/5 transition-all font-medium">
            View Live Course
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-2xl">
            {JSON.stringify(error)}
          </div>
        )}

        {/* Main Form Card */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] shadow-2xl backdrop-blur-sm overflow-hidden">
          <form onSubmit={handleSubmit} className="p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Side: Media & Status */}
              <div className="lg:col-span-4 space-y-8">
                <div>
                  <label className={labelStyle}>Update Cover Image</label>
                  <div className="relative group cursor-pointer aspect-video w-full rounded-3xl border-2 border-dashed border-white/10 overflow-hidden bg-black/20">
                    <img
                      src={previewImage}
                      alt="Course"
                      className="w-full h-full object-cover group-hover:opacity-40 transition-opacity"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-2xl mb-1">📷</span>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        Change Image
                      </p>
                    </div>
                    <input
                      type="file"
                      onChange={handleImageChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className={labelStyle}>Course Status</label>
                  <div
                    className={`p-1 rounded-2xl border border-white/10 flex items-center bg-black/20`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, status: "published" })
                      }
                      className={`flex-1 py-2 px-4 rounded-xl text-sm font-bold transition-all ${formData.status === "published" ? "bg-purple-600 text-white shadow-lg" : "text-gray-500"}`}
                    >
                      Published
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, status: "draft" })
                      }
                      className={`flex-1 py-2 px-4 rounded-xl text-sm font-bold transition-all ${formData.status === "draft" ? "bg-white/10 text-white" : "text-gray-500"}`}
                    >
                      Draft
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Side: Form Details */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <label className={labelStyle}>Course Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>Course Description</label>
                  <textarea
                    name="desc"
                    value={formData.desc}
                    onChange={handleChange}
                    rows="5"
                    className={`${inputStyle} resize-none`}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelStyle}>Duration</label>
                    <input
                      type="text"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className={inputStyle}
                    />
                  </div>
                  <div>
                    <label className={labelStyle}>Fee (INR)</label>
                    <input
                      type="number"
                      name="fee"
                      value={formData.fee}
                      onChange={handleChange}
                      className={inputStyle}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={labelStyle}>Assigned Head Teacher</label>
                    <select
                      name="M_teacher"
                      value={formData.M_teacher}
                      onChange={handleChange}
                      className={inputStyle}
                    >
                      <option value="">Select Head Teacher</option>

                      {formData.M_teacher && !selectedTeacherExists && (
                        <option
                          className="bg-[#1a1a22] text-white"
                          value={formData.M_teacher}
                        >
                          {formData.M_teacherName || "Current Head Teacher"}
                        </option>
                      )}

                  {headTeacher?.map((teacher) => (

                    <option 
                    className="bg-[#1a1a22] text-white"
                      key={teacher.id}
                      value={String(teacher.id)}
                    >
                      {teacher.username}
                    </option>

                  ))}
                    </select>
                  </div>

                </div>
              </div>
            </div>

            {/* Form Footer */}
            <div className="mt-12 flex items-center justify-end gap-4 border-t border-white/5 pt-8">
              <button
                type="button"
                onClick={() => navigate("/admin/course/allCourse")}
                className="text-gray-400 font-medium hover:text-white transition-colors px-4"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading || authLoading || !user?.id}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-10 rounded-2xl shadow-lg shadow-purple-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>

        {/* Danger Zone Section */}
        <div className="bg-red-500/5 border border-red-500/20 rounded-[2.5rem] p-8 lg:p-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold text-red-500 mb-1 flex items-center gap-2 justify-center md:justify-start">
                <span>⚠️</span> Danger Zone
              </h3>
              <p className="text-gray-500 text-sm">
                Deleting this course will remove all associated student progress
                and files. This action is permanent.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="whitespace-nowrap px-8 py-3 rounded-2xl border-2 border-red-500/50 text-red-500 font-bold hover:bg-red-500 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Deleting..." : "Delete Course"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditCourse;
