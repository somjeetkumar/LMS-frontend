import { createContext, useContext, useReducer } from "react";
import api from "../services/api";
import { useEffect } from "react";


export const authContext = createContext()
// const useReducer()

const initialState = {
    user:null,
    token:null,
    isAuthenticated:false,
    loading:true,
    error:null,
    registerError:null,
 
}

const authReducer = (state,action) =>{
    
    
    switch (action.type) {
        case 'LOGIN_START':
            return {
                ...state,
                loading:true,

            };
        case 'LOGIN_SUCCESS':
            return {
                ...state,
                user: action.payload.data.user,
                token:action.payload.data.token,
                loading:false,
                isAuthenticated:!!action.payload.data.token,
                error: null,
                registerError:null,
                

        };

        case 'LOGIN_ERROR':
            
            return {
                ...state,
                token:null,
                user:null,
                loading:false,
                isAuthenticated:false,
                error: action.payload.error,
                registerError:null,
                

        };

        case 'RESTORE_USER':
            
            return {
                ...state,
                token:action.payload.token,
                user:action.payload.user,
                loading:false,
                isAuthenticated:!!action.payload.token,
                error: null,
                registerError:null,
                

        };
        case 'REGISTER_ERROR':
            
            return {
                ...state,
                token:null,
                user:null,
                loading:false,
                isAuthenticated:null,
                error: null,
                registerError:action.payload,

        };
        
        case "LOGOUT":
            return {
                ...initialState
            }
        case "AUTH_CHECK_DONE":
            return{
                ...initialState,
                loading: false,

            }
        default:
            return state
    }
}



export const AuthContextProvider = ({children})=>{
    
const [state,dispatch] = useReducer(authReducer,initialState)



    useEffect(() => {

      const token = localStorage.getItem('accessToken')
      const user = localStorage.getItem('user')
        if(token && user){
            dispatch({
                type:'RESTORE_USER',
                payload:{token:token,user:JSON.parse(user)}
            })
        }else{
            dispatch({type:"AUTH_CHECK_DONE"})
        }
    }, [])


    async function login(data) {
        try{
            dispatch({type:"LOGIN_START"})
            
            const res =  await api.post('/auth/login/',data)
            
            if(res.status == 200){
                dispatch({type:"LOGIN_SUCCESS",payload:res})
                localStorage.setItem('accessToken',res.data.access)
                localStorage.setItem('refresh',res.data.refresh)
                localStorage.setItem('user',JSON.stringify(res.data.user))
                
                
            }
            
        }catch(error){
            
            const message =
                error.response?.data?.err?.[0] ||
                error.response?.data?.non_field_errors?.[0] ||
                error.response?.data?.detail ||
                "Login failed";
             dispatch({type:"LOGIN_ERROR",payload:{error:message,status:error.response.status}})
            
        }
    }



    function logout(){

        localStorage.removeItem('accessToken')
        localStorage.removeItem('refresh')
        localStorage.removeItem('token')
        localStorage.removeItem('user')

        dispatch({type:"LOGOUT"})
        
    }



    async function userRegister(data){
        try{
        const res =  await api.post('/auth/register/',data)
        
        if(res.status == 201){
            return res
        }
        }catch(err){
            const message = err.response?.data?.username?.[0]
            
            
            dispatch({type:"REGISTER_ERROR",payload:message})

            
        }
    }



    async function otpVerify(username,otp){
        try{
        const res =  await api.post('/auth/verify_mail/',{
            username:username,
            otp:otp
        })
        
        if(res.status == 200){
            return res
        }
        }catch(err){
            
            throw err;
        }
    }

    return (
        <authContext.Provider value={{
            user:state.user,
            token:state.token,
            isAuthenticated:state.isAuthenticated,
            loading:state.loading,
            error:state.error,
            registerError:state.registerError,
            login,
            logout,
            userRegister,
            otpVerify,
            dispatch
        }}>
            
            {children}
        </authContext.Provider>
        )
}


export function useAuth() {
  return useContext(authContext);
}
