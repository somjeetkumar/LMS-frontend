
import { useCallback, useReducer } from "react";
import api from "../../../../services/api";
import { CourseContext } from "./CourseContextStore";
// import api from "../api/api"; // your axios instance


// =======================
// INITIAL STATE
// =======================

const initialState = {
    courses: [],
    singleCourse: null,
    enrollments: [],
    subjects: [],
    

    loading: false,
    error: null,

    successMessage: null,
};


// =======================
// REDUCER
// =======================

const CourseReducer = (state, action) => {

    switch (action.type) {

        // -----------------------
        // LOADING
        // -----------------------

        case "COURSE_LOADING":
            return {
                ...state,
                loading: true,
                error: null,
            };


        // -----------------------
        // ERROR
        // -----------------------

        case "COURSE_ERROR":
            return {
                ...state,
                loading: false,
                error: action.payload,
            };


        // -----------------------
        // GET ALL COURSES
        // -----------------------

        case "GET_COURSES":
            return {
                ...state,
                loading: false,
                courses: action.payload,
            };


        // -----------------------
        // GET SINGLE COURSE
        // -----------------------

        case "GET_SINGLE_COURSE":
            return {
                ...state,
                loading: false,
                singleCourse: action.payload,
            };


        // -----------------------
        // CREATE COURSE
        // -----------------------

        case "CREATE_COURSE":
            return {
                ...state,
                loading: false,
                courses: [action.payload, ...state.courses],
                successMessage: "Course created successfully",
            };


        // -----------------------
        // UPDATE COURSE
        // -----------------------

        case "UPDATE_COURSE":
            return {
                ...state,
                loading: false,

                courses: state.courses.map((course) =>
                    course.id === action.payload.id
                        ? action.payload
                        : course
                ),

                singleCourse: action.payload,

                successMessage: "Course updated successfully",
            };


        // -----------------------
        // DELETE COURSE
        // -----------------------

        case "DELETE_COURSE":
            return {
                ...state,
                loading: false,

                courses: state.courses.filter(
                    (course) => course.id !== action.payload
                ),

                successMessage: "Course deleted successfully",
            };


        // -----------------------
        // COURSE SUBJECTS
        // -----------------------

        case "GET_COURSE_SUBJECTS":
            return {
                ...state,
                loading: false,
                subjects: action.payload,
            };


        // -----------------------
        // COURSE ENROLLMENTS
        // -----------------------

        case "GET_COURSE_ENROLLMENTS":
            return {
                ...state,
                loading: false,
                enrollments: action.payload,
            };


        // -----------------------
        // CLEAR MESSAGE
        // -----------------------

        case "CLEAR_MESSAGE":
            return {
                ...state,
                successMessage: null,
            };


        default:
            return state;
    }
};


// =======================
// PROVIDER
// =======================

export const CourseProvider = ({ children }) => {

    const [state, dispatch] = useReducer(
        CourseReducer,
        initialState
    );


    // ==========================================
    // GET ALL COURSES
    // ==========================================

    const getCourses = useCallback(async () => {

        dispatch({ type: "COURSE_LOADING" });

        try {

            const response = await api.get("/study/course/");

            dispatch({
                type: "GET_COURSES",
                payload: response.data,
            });

        } catch (error) {

            dispatch({
                type: "COURSE_ERROR",
                payload: error.response?.data || "Something went wrong",
            });

        }
    }, []);



    
    // ==========================================
    // GET Head Teachers
    // ==========================================

    const getHeadTeacher = useCallback(async () => {

        try {

// 
            const response = await api.get("/auth/headTeacherListView/");

            return response.data

        } catch (error) {

            dispatch({
                type: "COURSE_ERROR",
                payload: error.response?.data || "Something went wrong",
            });

        }
    }, []);




    // ==========================================
    // GET SINGLE COURSE
    // ==========================================

    const getSingleCourse = useCallback(async (id) => {

        dispatch({ type: "COURSE_LOADING" });

        try {

            const response = await api.get(`/study/course/${id}/`);

            dispatch({
                type: "GET_SINGLE_COURSE",
                payload: response.data,
            });

        } catch (error) {

            dispatch({
                type: "COURSE_ERROR",
                payload: error.response?.data || "Something went wrong",
            });

        }
    }, []);


    // ==========================================
    // CREATE COURSE
    // ==========================================

    const createCourse = async (formData) => {

        dispatch({ type: "COURSE_LOADING" });

        try {

            const response = await api.post("/study/course/",formData);

            dispatch({
                type: "CREATE_COURSE",
                payload: response.data,
            });

        } catch (error) {

            dispatch({
                type: "COURSE_ERROR",
                payload: error.response?.data || "Something went wrong",
            });

        }
    };


    // ==========================================
    // UPDATE COURSE
    // ==========================================

    const updateCourse = async (id, formData) => {
            
            
        dispatch({ type: "COURSE_LOADING" });

        try {

            const response = await api.put(
                `/study/course/${id}/`,
                formData
            );

            dispatch({
                type: "UPDATE_COURSE",
                payload: response.data,
            });

            return response.data;

        } catch (error) {

            dispatch({
                type: "COURSE_ERROR",
                payload: error.response?.data || "Something went wrong",
            });

            return null;

        }
    };


    // ==========================================
    // DELETE COURSE
    // ==========================================

    const deleteCourse = async (id) => {

        dispatch({ type: "COURSE_LOADING" });

        try {

            await api.delete(`/study/course/${id}/`);

            dispatch({
                type: "DELETE_COURSE",
                payload: id,
            });

            return true;

        } catch (error) {

            dispatch({
                type: "COURSE_ERROR",
                payload: error.response?.data || "Something went wrong",
            });

            return false;

        }
    };


    // ==========================================
    // GET COURSE SUBJECTS
    // ==========================================

    const getCourseSubjects = async (id) => {

        dispatch({ type: "COURSE_LOADING" });

        try {

            const response = await api.get(
                `/study/course/${id}/subject/`
            );

            dispatch({
                type: "GET_COURSE_SUBJECTS",
                payload: response.data,
            });

        } catch (error) {

            dispatch({
                type: "COURSE_ERROR",
                payload: error.response?.data || "Something went wrong",
            });

        }
    };


    // ==========================================
    // GET COURSE ENROLLMENTS
    // ==========================================

    const getCourseEnrollments = async (id) => {

        dispatch({ type: "COURSE_LOADING" });

        try {

            const response = await api.get(
                `/study/course/${id}/enrollment/`
            );

            dispatch({
                type: "GET_COURSE_ENROLLMENTS",
                payload: response.data,
            });

        } catch (error) {

            dispatch({
                type: "COURSE_ERROR",
                payload: error.response?.data || "Something went wrong",
            });

        }
    };


    // ==========================================
    // CLEAR MESSAGE
    // ==========================================

    const clearMessage = () => {
        dispatch({ type: "CLEAR_MESSAGE" });
    };


    return (

        <CourseContext.Provider
            value={{

                // states
                ...state,

                // functions
                getCourses,
                getSingleCourse,
                createCourse,
                updateCourse,
                deleteCourse,
                getCourseSubjects,
                getCourseEnrollments,
                clearMessage,
                getHeadTeacher,
            }}
        >
            {children}
        </CourseContext.Provider>
    );
};


