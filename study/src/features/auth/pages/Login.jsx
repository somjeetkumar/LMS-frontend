


import React, { useContext, useEffect, useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import OTPVerify from './OTPVerify';

export default function Login() {
    
    const { error, login, dispatch, user } = useAuth(); // Removed global 'loading' from here
    const navigate = useNavigate();
    const [showOtp, setShowOtp] = useState(false);
    
    // FIX: Use a local loading state instead of a shared global one
    const [isSubmitting, setIsSubmitting] = useState(false); 
    
    const [loginData, setLoginData] = useState({
        username: "",
        password: ""
    });

    useEffect(() => {
        if (dispatch) {
            dispatch({ type: 'RESET_AUTH' }); 
        }
    }, [dispatch]);

    useEffect(() => {
        if (user?.role === "admin") {
            navigate("/admin/dashbord");
        } else if (user?.role === "teacher") {
            navigate("/teacher/dashbord");
        } else if (user?.role === "student") {
            navigate("/student/dashbord/myCourse");
        }
    }, [user, navigate]);

    useEffect(() => {
        if (error === "account_not_verified") {
            setShowOtp(true);
        }
    }, [error]);
    
    const [validationErrors, setValidationErrors] = useState({
        username: "",
        password: ""
    });

    const handelSubmit = async (e) => {
        e.preventDefault();
        
        let errors = { username: "", password: "" };
        let isValid = true;
        sessionStorage.setItem('username', loginData.username);

        if (!loginData.username.trim()) {
            errors.username = "Username is required";
            isValid = false;
        }
        if (!loginData.password.trim()) {
            errors.password = "Password is required";
            isValid = false;
        }

        setValidationErrors(errors);

        if (isValid) {
            try {
                setIsSubmitting(true); // Turn on loading locally
                await login(loginData);
                
                setLoginData({
                    username: "",
                    password: ""
                });
            } catch (err) {
                console.error("Login component error:", err);
            } finally {
                setIsSubmitting(false); // Turn off loading locally when done
            }
        }
    };

    const handelForgotPassword = async () => {
        if (loginData.username === '') {
            alert('please enter your username');
            return;
        }

        const res = await api.post('/auth/forgot_password/', { username: loginData.username });
        sessionStorage.setItem('username', loginData.username);
        if (res.status === 200) {
            alert('otp send on your email');
            navigate('/forgotPassword');
        }
    };

    return (
        <>
        {showOtp ? (
            <OTPVerify setShowOtp={setShowOtp} showOtp={showOtp} />
        ) : (
            <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6 relative overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />

                <div className="max-w-5xl w-full grid lg:grid-cols-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl z-10">

                    {/* Left Side: Brand */}
                    <div className="hidden lg:flex flex-col justify-center p-12 bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border-r border-white/10 relative">
                        <div className="z-10">
                            <h2 className="text-4xl font-bold mb-6 italic">Welcome Back to <br /> ABA English</h2>
                            <p className="text-gray-400 leading-relaxed mb-8">
                                Continue your journey with modern learning tools and expert-led courses.
                            </p>
                            <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
                                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80" alt="Student" className="object-cover w-full h-full" />
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Form */}
                    <div className="p-8 lg:p-16 flex flex-col justify-center">
                        <div className="mb-6 text-center lg:text-left">
                            <h1 className="text-3xl font-bold mb-2">Sign In</h1>
                            <p className="text-gray-400">Don't have an account? <Link to={'/register'}> <span className="text-purple-400 cursor-pointer hover:underline">Register</span></Link></p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-2xl text-red-500 text-sm flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                {error}
                            </div>
                        )}

                        <form className="space-y-5" onSubmit={handelSubmit}>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-300">Username</label>
                                <input
                                    type="text"
                                    value={loginData.username}
                                    onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                                    placeholder="Enter your username"
                                    className={`w-full bg-white/5 border ${validationErrors.username ? 'border-red-500/50' : 'border-white/10'} rounded-2xl px-5 py-4 focus:border-purple-500/50 outline-none transition-all text-white`}
                                />
                                {validationErrors.username && <p className="text-red-500 text-xs ml-1">{validationErrors.username}</p>}
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-medium text-gray-300">Password</label>
                                    <button 
                                        type="button" 
                                        onClick={handelForgotPassword} 
                                        className="text-xs text-purple-400 cursor-pointer hover:text-purple-300 transition-colors"
                                    >
                                        Forgot password?
                                    </button>
                                </div>
                                <input
                                    type="password"
                                    value={loginData.password}
                                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                    placeholder="••••••••"
                                    className={`w-full bg-white/5 border ${validationErrors.password ? 'border-red-500/50' : 'border-white/10'} rounded-2xl px-5 py-4 focus:border-purple-500/50 outline-none transition-all text-white`}
                                />
                                {validationErrors.password && <p className="text-red-500 text-xs ml-1">{validationErrors.password}</p>}
                            </div>

                            {/* UPDATED: Uses isolated isSubmitting state */}
                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 py-4 rounded-2xl font-bold shadow-lg shadow-purple-500/20 active:scale-[0.98] transition-all disabled:opacity-50 text-white"
                            >
                                {isSubmitting ? "Signing In..." : "Sign In"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        )}
        </>
    );
}