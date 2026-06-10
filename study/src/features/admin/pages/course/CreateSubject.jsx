


import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../../../services/api";

const CreateSubject = () => {

    const { id } = useParams();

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

    useEffect(() => {

        getTeachers();

    }, []);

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
    // CREATE SUBJECT
    // =====================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response = await api.post(
                `/study/course/${id}/subject/`,
                formData
            );

            

            alert("Subject Created");

            // RESET FORM
            setFormData({
                sub_name: "",
                total_chapter: "",
                teacher: "",
                desc: "",
            });

        } catch (error) {

            console.log(error.response?.data);

        } finally {

            setLoading(false);
        }
    };

    return (

        <div className="p-5 bg-zinc-900 rounded-lg">

            <h1 className="text-2xl text-white mb-5">
                Create Subject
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
                        ? "Creating..."
                        : "Create Subject"
                    }

                </button>

            </form>

        </div>
    );
};

export default CreateSubject;

