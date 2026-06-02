import React from "react";
import { Film } from "lucide-react";
import { useNavigate } from "react-router";

const Login = () => {
     let navigate = useNavigate()
  return (
    <div className="min-h-screen bg-[#020B2D] text-white flex items-center justify-center px-6">
      <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Section */}
        <div>
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1A1020] border border-orange-500/30 mb-6">
            <Film size={16} className="text-orange-400" />
            <span className="tracking-[6px] text-sm text-orange-300">
              CINEVIEW
            </span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
            Welcome to Your
            <br />
            Cinema Hub
          </h1>

          <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
            Discover blockbuster trailers, save your favorite movies,
            and build your ultimate watchlist.
          </p>
        </div>

        {/* Right Section */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-[#040C31] border border-slate-800 rounded-[32px] p-8">

            <p className="text-center tracking-[6px] text-orange-300 text-xs mb-3">
              WELCOME BACK
            </p>

            <h2 className="text-center text-4xl font-bold mb-3">
              Sign In
            </h2>

            <p className="text-center text-slate-400 text-sm mb-10">
              Access your personalized cinema experience
            </p>

            {/* Email */}
            <div className="mb-5">
              <label className="block mb-2 font-medium text-sm">
                Email
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-5 py-4 rounded-full bg-[#071537] border border-slate-700 outline-none focus:border-orange-400 placeholder:text-slate-500"
              />
            </div>

            {/* Password */}
            <div className="mb-7">
              <label className="block mb-2 font-medium text-sm">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-5 py-4 rounded-full bg-[#071537] border border-slate-700 outline-none focus:border-orange-400 placeholder:text-slate-500"
              />
            </div>

            {/* Sign In Button */}
            <button className="w-full py-4 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-black font-semibold text-lg hover:opacity-90 transition">
              Sign In
            </button>

            {/* Divider */}
            <div className="flex items-center my-8">
              <div className="flex-1 h-px bg-slate-800"></div>

              <span className="px-4 text-slate-400 text-sm">
                New to CINEVIEW?
              </span>

              <div className="flex-1 h-px bg-slate-800"></div>
            </div>

            {/* Create Account */}
            <button  onClick = {()=>{navigate('register')}} className="w-full py-4 rounded-full border-2 border-orange-500 bg-[#1A1020] text-orange-300 text-lg font-medium hover:bg-orange-500/10 transition">
              Create Account
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;