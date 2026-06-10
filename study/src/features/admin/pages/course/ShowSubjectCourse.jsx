

import React, { useEffect, useState } from "react";
import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import api from "../../../../services/api";

import {
    BookOpen,
    User,
    Layers,
    Loader2,
    Eye,
    Edit3,
    Trash2
} from "lucide-react";

const ShowSubjects = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [subjects, setSubjects] = useState([]);

    const [loading, setLoading] = useState(false);

    // =========================================
    // GET SUBJECTS
    // =========================================

    const getSubjects = async () => {

        try {

            setLoading(true);

            const response = await api.get(
                `/study/course/${id}/subject/`
            );

            

            setSubjects(response.data.subjects);

        } catch (error) {

            console.log(error.response?.data);

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        getSubjects();

    }, [id]);

    // =========================================
    // DELETE SUBJECT
    // =========================================

    const handleDelete = async (subjectId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this subject?"
        );

        if (!confirmDelete) return;

        try {

            await api.delete(
                `/study/subject/${subjectId}/`
            );

            // Remove subject instantly from UI
            setSubjects((prevSubjects) =>
                prevSubjects.filter(
                    (subject) => subject.id !== subjectId
                )
            );

            alert("Subject Deleted Successfully");

        } catch (error) {

            console.log(error.response?.data);

            alert("Failed To Delete Subject");
        }
    };

    // =========================================
    // EDIT SUBJECT
    // =========================================

    const handleEdit = (subject) => {

        navigate(
            `/admin/subject/update/${subject.id}`
        );
    };

    // =========================================
    // LOADING
    // =========================================

    if (loading) {

        return (

            <div className="flex flex-col items-center justify-center min-h-[400px]">

                <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />

                <p className="text-zinc-400 mt-4 font-medium tracking-wide">
                    Loading Subjects...
                </p>

            </div>
        );
    }

    return (

        <div className="p-6 lg:p-10 space-y-8">

            {/* ========================================= */}
            {/* HEADER */}
            {/* ========================================= */}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                <div className="space-y-1">

                    <h1 className="text-3xl font-bold text-white tracking-tight">
                        Course Subjects
                    </h1>

                    <p className="text-zinc-500 text-sm italic">
                        Managing curriculum for Course ID: {id}
                    </p>

                </div>

                <Link
                    to={`/admin/course/${id}/subjectCreate`}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-indigo-500/20"
                >
                    + Add New Subject
                </Link>

            </div>

            {/* ========================================= */}
            {/* SUBJECT GRID */}
            {/* ========================================= */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                {
                    subjects?.length > 0
                    ? (
                        subjects.map((subject) => (

                            <div
                                key={subject.id}
                                className="group relative bg-[#1c1c24]/60 backdrop-blur-md border border-white/5 hover:border-indigo-500/30 rounded-2xl p-6 transition-all duration-300"
                            >

                                {/* TOP */}
                                <div className="flex items-start justify-between mb-5">

                                    <div className="p-3 bg-indigo-500/10 rounded-xl">

                                        <BookOpen className="w-6 h-6 text-indigo-400" />

                                    </div>

                                    {/* ACTION BUTTONS */}
                                    <div className="flex items-center space-x-1 bg-zinc-900/50 p-1 rounded-lg border border-white/5">

                                        {/* VIEW */}
                                        <button
                                            title="View Details"
                                            className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-md transition-colors"
                                        >
                                            <Eye size={16} />
                                        </button>

                                        {/* EDIT */}
                                        <Link
                                        to={`/admin/course/${id}/UpdateSubject/${subject.id}`}
                                            // onClick={() => handleEdit(subject)}
                                            title="Edit Subject"
                                            className="p-2 text-zinc-400 hover:text-indigo-400 hover:bg-indigo-400/10 rounded-md transition-colors"
                                        >
                                            <Edit3 size={16} />
                                        </Link>

                                        {/* DELETE */}
                                        <button
                                            onClick={() => handleDelete(subject.id)}
                                            title="Delete Subject"
                                            className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-400/10 rounded-md transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>

                                    </div>

                                </div>

                                {/* SUBJECT NAME */}
                                <h2 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-indigo-300 transition-colors">

                                    {subject.sub_name}

                                </h2>

                                {/* DESCRIPTION */}
                                <p className="text-zinc-500 text-sm line-clamp-2 mb-6 h-10">

                                    {
                                        subject.desc
                                        || "No additional description provided for this subject."
                                    }

                                </p>

                                {/* FOOTER */}
                                <div className="flex items-center justify-between pt-5 border-t border-white/5">

                                    {/* TEACHER */}
                                    <div className="flex items-center">

                                        <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center mr-2 border border-zinc-700">

                                            <User
                                                size={14}
                                                className="text-indigo-400"
                                            />

                                        </div>

                                        <div>

                                            <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider leading-none">
                                                Teacher
                                            </p>

                                            <p className="text-xs text-zinc-300 font-medium">

                                                {
                                                    subject.teacher
                                                    || "No Teacher"
                                                }

                                            </p>

                                        </div>

                                    </div>

                                    {/* CHAPTER */}
                                    <div className="text-right">

                                        <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider leading-none">
                                            Chapters
                                        </p>

                                        <div className="flex items-center justify-end text-zinc-300 mt-0.5">

                                            <Layers
                                                size={12}
                                                className="mr-1 text-indigo-400"
                                            />

                                            <span className="text-xs font-semibold">

                                                {
                                                    subject.total_chapter
                                                    || 0
                                                }

                                            </span>

                                        </div>

                                    </div>

                                </div>

                            </div>
                        ))
                    )
                    : (
                        <div className="col-span-full py-20 text-center border-2 border-dashed border-zinc-800 rounded-3xl">

                            <p className="text-zinc-600 font-medium italic">
                                No subjects available for this course.
                            </p>

                        </div>
                    )
                }

            </div>

        </div>
    );
};

export default ShowSubjects;