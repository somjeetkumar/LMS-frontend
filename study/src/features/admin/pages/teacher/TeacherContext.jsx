import React, { createContext, useContext, useReducer } from 'react'
import { Children } from 'react';
import api from '../../../../services/api';

export const  TeacherContext = createContext()

const initialState = {
   teachers: [],
   error: null
}


const TeacherReducer = (state,action) =>{
    switch (action.type) {
        case 'CREATE_TEACHER':
            return {
            ...state,
            teachers: [],
            error: action.payload.error,
            }
        
        case 'TEACHER_LIST':
            return {
            ...state,
            teachers: action.payload.teacher,
            error: action.payload.error,
            }
        

        default:
            None
            break;
    }
}


export const TeacherContextProvider = ({children}) =>{
    
    const [teacherState,dispatch] = useReducer(TeacherReducer,initialState)

    const createTeacher = async(data)=>{
        
        
        try {
            
            const res =  await api.post('/auth/teacherRegister/',data)
            
            
            if(res.status == 201){
                return res
            }
        } catch (error) {
            console.log(error.response);
            
            const er = error.response
            dispatch({type:"CREATE_TEACHER",payload:{error:er}})
        }
    }

    const listTeacher = async() => {
        try {     
            const res =  await api.get('/auth/teacherList/')
            // if(res.state == 200){
                const teacher = res.data
                dispatch({type:"TEACHER_LIST",payload:{teacher:teacher}})
                return res
            // }
        } catch (error) {
            const er = error.response
            dispatch({type:"TEACHER_LIST",payload:{error:er}})
        }
    }

    return (
        <TeacherContext.Provider value={{
            teachers:teacherState.teacher,
            error:teacherState.error,
            createTeacher,
            listTeacher
        }}>
        {children}
        </TeacherContext.Provider>
        )
}



export function useTeacherContext() {
    return useContext(TeacherContext)
}