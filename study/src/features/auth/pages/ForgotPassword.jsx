import React, { useState, useRef, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import { Await, useNavigate } from "react-router-dom";
import api from "../../../services/api";

export default function ForgotPassword() {
  const navigate = useNavigate();
  const { otpVerify } = useAuth();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(30);
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef([]);
  const [errors, setErrors] = useState({});
  
  const [userData, setUserdata] = useState(() => ({
    username: sessionStorage.getItem("username") || "",
  }));
  const [newPassword, setNewPassword] = useState({
    password:"",
    check_password:""
  });

  // Timer logic for resend
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    // Move to next input
    if (element.value !== "" && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    // Move to previous input on backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

//   validation password
  const validate = () => {
    let newErrors = {};

    if (!newPassword.password) {
      newErrors.password = "Password is required";
    } else if (newPassword.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    if (!newPassword.check_password) {
      newErrors.check_password = "Please confirm your password";
    } else if (newPassword.check_password !== newPassword.password) {
      newErrors.check_password = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  // resetpassword api work
  const handleSubmit = async (e) => {
    e.preventDefault();
    if(validate()){

    if (isVerifying) return;

    const otpString = otp.join("");
    if (otpString.length < 6) {
      setError("Please enter the full 6-digit code");
    } else {
      setError("");
      setIsVerifying(true);

      try {
        const res = await api.post('/auth/reset_password/',{username:userData.username, otp:otpString,new_password:newPassword.password});
        
        
        if (res?.status === 200) {
            alert('your password is reset now')
          navigate("/login");
        }
      } catch {
        setError("OTP verification failed. Please try again.");
      } finally {
        setIsVerifying(false);
      }
    }
    }
  };

  // otp resend
  const handelResendOtp = async () => {
    setTimer(30);
    const res = await api.post("/auth/reSendOtp/", {
      username: userData.username,
    });
    if (res.status == 200) {
      
      alert(
        `OTP sent successfully to ${userData.email}. Please check your email to verify your account.`,
      );
    }
  };

  return (
    <div>
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6 relative overflow-hidden">
        {/* Background Decorative Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-md w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 lg:p-12 shadow-2xl z-10 text-center">
          <div className="mb-8">
            <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-purple-500/30">
              <svg
                className="w-8 h-8 text-purple-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold mb-2">Verify Your Email</h1>
            <p className="text-gray-400 text-sm">
              We've sent a 6-digit code to <br />
              <span className="text-white font-medium">{userData.email}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="flex justify-between gap-2">
              {otp.map((data, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  ref={(el) => (inputRefs.current[index] = el)}
                  value={data}
                  onChange={(e) => handleChange(e.target, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  className="w-12 h-14 sm:w-14 sm:h-16 bg-white/5 border border-white/10 rounded-xl text-center text-2xl font-bold text-white focus:border-purple-500/50 focus:bg-white/10 outline-none transition-all"
                />
              ))}
            </div>

            {/* Password Field */}


              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300">
                    New Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={newPassword.password}
                    onChange={(e)=>setNewPassword({...newPassword,password:e.target.value})}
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
                    value={newPassword.check_password}
                    onChange={(e) => {
                      setNewPassword({
                        ...newPassword,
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







            {error && <p className="text-red-500 text-xs">{error}</p>}

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 py-4 rounded-2xl font-bold shadow-lg shadow-purple-500/20 active:scale-[0.98] transition-all disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isVerifying ? "Verifying..." : "Verify Account"}
            </button>
          </form>

          <div className="mt-8 text-sm">
            <p className="text-gray-500">
              Didn't receive the code?{" "}
              {timer > 0 ? (
                <span className="text-purple-400 font-medium">
                  Resend in {timer}s
                </span>
              ) : (
                <button
                  onClick={handelResendOtp}
                  className="text-purple-400 font-bold hover:underline"
                >
                  Resend Code
                </button>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
