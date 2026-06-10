import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../../services/api";

const UpdateSubject = () => {

    const { sub } = useParams();

    const navigate = useNavigate();

    // =====================================
    // FORM DATA
    // =====================================

    const [formData, setFormData] = useState({
        sub_name: "",
        total_chapter: "",
        teacher: "",
        desc: "",
    });

    // =====================================
    // STATES
    // =====================================

    const [loading, setLoading] = useState(false);

    const [fetchLoading, setFetchLoading] = useState(true);

    const [teachers, setTeachers] = useState([]);

    const [teacherLoading, setTeacherLoading] = useState(false);

    // =====================================
    // GET ALL TEACHERS
    // =====================================

    const getTeachers = async () => {

        try {

            setTeacherLoading(true);

            const response = await api.get(
                `/auth/teacherList`
            );


            setTeachers(response.data);

        } catch (error) {

            console.log(error.response?.data);

        } finally {

            setTeacherLoading(false);
        }
    };

    // =====================================
    // GET SINGLE SUBJECT
    // =====================================

    const fetchSubject = async () => {

        try {

            const response = await api.get(
                `/study/subject/${sub}/`
            );

            

            setFormData({
                sub_name: response.data.sub_name || "",
                total_chapter: response.data.total_chapter || "",
                teacher: response.data.teacher_id || "",
                desc: response.data.desc || "",
            });

        } catch (error) {

            console.log(error.response?.data);

        } finally {

            setFetchLoading(false);
        }
    };

    // =====================================
    // USE EFFECT
    // =====================================

    useEffect(() => {

        getTeachers();

        fetchSubject();

    }, [sub]);

    // =====================================
    // HANDLE CHANGE
    // =====================================

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // =====================================
    // UPDATE SUBJECT
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await api.put(
                `/study/subject/${sub}/`,
                formData
            );

            

            alert("Subject Updated Successfully");

            navigate(-1);

        } catch (error) {

            console.log(error.response?.data);

        } finally {

            setLoading(false);
        }
    };

    // =====================================
    // LOADING
    // =====================================

    if (fetchLoading) {

        return (

            <div className="text-white p-5">
                Loading...
            </div>
        );
    }

    return (

        <div className="p-5 bg-zinc-900 rounded-lg">

            <h1 className="text-2xl text-white mb-5">
                Update Subject
            </h1>

            <form
                onSubmit={handleSubmit}
                className="space-y-4"
            >

                {/* SUBJECT NAME */}
                <input
                    type="text"
                    name="sub_name"
                    placeholder="Subject Name"
                    value={formData.sub_name}
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-zinc-800 text-white outline-none"
                />

                {/* TOTAL CHAPTER */}
                <input
                    type="number"
                    name="total_chapter"
                    placeholder="Total Chapters"
                    value={formData.total_chapter}
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-zinc-800 text-white outline-none"
                />

                {/* TEACHER SELECT */}
                <select
                    name="teacher"
                    value={formData.teacher}
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-zinc-800 text-white outline-none"
                >

                    <option value="">
                        Select Teacher (Optional)
                    </option>

                    {
                        teachers?.map((teacher) => (

                            <option
                                key={teacher.id}
                                value={teacher.id}
                            >
                                {teacher.username}
                            </option>
                        ))
                    }

                </select>

                {/* DESCRIPTION */}
                <textarea
                    name="desc"
                    placeholder="Description"
                    value={formData.desc}
                    onChange={handleChange}
                    className="w-full p-3 rounded bg-zinc-800 text-white outline-none"
                    rows="5"
                />

                {/* BUTTON */}
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded text-white transition-all"
                >

                    {
                        loading
                        ? "Updating..."
                        : "Update Subject"
                    }

                </button>

            </form>

        </div>
    );
};

export default UpdateSubject;