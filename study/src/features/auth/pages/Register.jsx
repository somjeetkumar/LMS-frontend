import React, { useState } from "react";
import { authContext, useAuth } from "../../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import OTPVerify from "./OTPVerify";


export default function Register() {
    
  const { userRegister,registerError ,error} = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    role: "student",
    password: "",
    check_password: "",
  });


  const [showOtp, setShowOtp] = useState(false);

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.username.trim())
      newErrors.username = "First name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!formData.check_password) {
      newErrors.check_password = "Please confirm your password";
    } else if (formData.check_password !== formData.password) {
      newErrors.check_password = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      const res = await userRegister(formData);

      if (res?.status == 201) {
        sessionStorage.setItem('username',formData.username)
        sessionStorage.setItem('email',formData.email)
        setShowOtp(true)
      }
      
      if(registerError != null ){
        
        setErrors({ ...errors, username: registerError })
      }
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for a specific field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  return (
    <div className="">
    {showOtp ? (
        <>
        <OTPVerify  setShowOtp={setShowOtp} showOtp={showOtp}/>
        </>
    ) : (
    
    <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center  p-6 relative overflow-hidden">
      {/* Background Decorative Glow */}
      <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full" />

      <div className="max-w-5xl w-full grid lg:grid-cols-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl z-10">
        {/* Left Side: Form */}
        <div className="p-8 lg:p-16 flex flex-col justify-center order-2 lg:order-1">
          
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="mb-10 text-center lg:text-left">
                <h1 className="text-3xl font-bold mb-2">Create Account</h1>
                <p className="text-gray-400">
                  Already a member?{" "}
                  <Link to={'/login'}><span className="text-purple-400 cursor-pointer hover:underline">
                    Sign In
                  </span></Link>
                </p>
              </div>
              {/* <div className="grid grid-cols-2 gap-4"> */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  username
                </label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  placeholder="testuser"
                  onChange={handleChange}
                  className={`w-full bg-white/5 border ${errors.username ? "border-red-500/50" : "border-white/10"} rounded-2xl px-5 py-3.5 focus:border-purple-500/50 outline-none text-white transition-all`}
                />
                {errors.username && (
                  <p className="text-red-500 text-xs mt-1">{errors.username}</p>
                )}
              </div>

              {/* </div> */}

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@mail.com"
                  className={`w-full bg-white/5 border ${errors.email ? "border-red-500/50" : "border-white/10"} rounded-2xl px-5 py-3.5 focus:border-purple-500/50 outline-none text-white transition-all`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min. 8 chars"
                    className={`w-full bg-white/5 border ${errors.password ? "border-red-500/50" : "border-white/10"} rounded-2xl px-5 py-3.5 focus:border-purple-500/50 outline-none text-white transition-all`}
                  />
                  {errors.password && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confrim password"
                    value={formData.check_password}
                    onChange={(e) => {
                      setFormData({
                        ...formData,
                        check_password: e.target.value,
                      });
                    }}
                    placeholder="Re-type password"
                    className={`w-full bg-white/5 border ${errors.check_password ? "border-red-500/50" : "border-white/10"} rounded-2xl px-5 py-3.5 focus:border-purple-500/50 outline-none text-white transition-all`}
                  />
                  {errors.check_password && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.check_password}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 py-4 rounded-2xl font-bold mt-4 shadow-lg shadow-purple-500/20 active:scale-[0.98] transition-all"
              >
                Register Now
              </button>

              <p className="text-[10px] text-gray-500 text-center px-4 leading-relaxed">
                By clicking "Register Now", you agree to our{" "}
                <span className="underline cursor-pointer">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="underline cursor-pointer">Privacy Policy</span>
                .
              </p>
            </form>
            </div>
        
        

        {/* Right Side: Visual Content */}
        <div className="hidden lg:flex flex-col justify-center p-12 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border-l border-white/10 relative order-1 lg:order-2">
          <div className="z-10">
            <h2 className="text-4xl font-bold mb-6 italic text-right">
              Start Your <br /> Journey Today
            </h2>
            <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80"
                alt="Registration"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      
      </div>
      </div>
      
        )}
    </div>
  );
}
