import { useContext } from "react";
import { CourseContext } from "./CourseContextStore";

export const useCourse = () => {
    return useContext(CourseContext);
};
