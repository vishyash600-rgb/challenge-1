import React from "react";
import { Film, Star, Smartphone, Gift } from "lucide-react";
import { useNavigate } from "react-router";

const Register = () => {
   let navigate = useNavigate()
  return (
    <div className="min-h-screen bg-[#020B2D] text-white flex items-center justify-center px-8">
      <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Section */}
        <div>
          {/* Logo */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#1A1020] border border-orange-500/20 mb-8">
            <Film size={16} className="text-orange-400" />
            <span className="tracking-[8px] text-sm text-orange-300">
              CINEVIEW
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight">
            Join the Cinema
            <br />
            Community
          </h1>

          {/* Description */}
          <p className="mt-6 text-xl text-slate-300 max-w-3xl leading-relaxed">
            Create an account and unlock a personalized movie experience
            like no other.
          </p>

          {/* Features */}
          <div className="mt-14 space-y-8">

            <div className="flex items-start gap-5">
              <Star
                size={40}
                className="text-yellow-400 shrink-0 mt-1"
                fill="currentColor"
              />

              <div>
                <h3 className="text-2xl font-semibold">
                  Personalized Recommendations
                </h3>

                <p className="text-slate-400 text-lg">
                  Get movie suggestions based on your favorites and watch
                  patterns.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <Smartphone
                size={40}
                className="text-purple-400 shrink-0 mt-1"
              />

              <div>
                <h3 className="text-2xl font-semibold">
                  Sync Across Devices
                </h3>

                <p className="text-slate-400 text-lg">
                  Access your watchlist and favorites from anywhere,
                  anytime.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <Gift
                size={40}
                className="text-orange-400 shrink-0 mt-1"
              />

              <div>
                <h3 className="text-2xl font-semibold">
                  Exclusive Features
                </h3>

                <p className="text-slate-400 text-lg">
                  Enjoy advanced filters, ratings, and curated collections.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Section */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-lg bg-[#040C31] border border-slate-800 rounded-[36px] p-10">

            <p className="text-center tracking-[8px] text-orange-300 text-sm mb-4">
              GET STARTED
            </p>

            <h2 className="text-center text-5xl font-bold mb-4">
              Create Account
            </h2>

            <p className="text-center text-slate-400 text-lg mb-10">
              Join thousands of movie enthusiasts
            </p>

            {/* Full Name */}
            <div className="mb-6">
              <label className="block mb-3 font-semibold text-lg">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Your name"
                className="w-full px-6 py-5 rounded-full bg-[#071537] border border-slate-700 text-lg placeholder:text-slate-500 outline-none focus:border-orange-400"
              />
            </div>

            {/* Email */}
            <div className="mb-6">
              <label className="block mb-3 font-semibold text-lg">
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-6 py-5 rounded-full bg-[#071537] border border-slate-700 text-lg placeholder:text-slate-500 outline-none focus:border-orange-400"
              />
            </div>

            {/* Password */}
            <div className="mb-8">
              <label className="block mb-3 font-semibold text-lg">
                Password
              </label>

              <input
                type="password"
                placeholder="Create a strong password"
                className="w-full px-6 py-5 rounded-full bg-[#071537] border border-slate-700 text-lg placeholder:text-slate-500 outline-none focus:border-orange-400"
              />
            </div>

            {/* Create Account Button */}
            <button
              className="w-full py-5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-black font-semibold text-xl shadow-[0_0_30px_rgba(255,100,50,0.3)] hover:opacity-90 transition"
            >
              Create Account
            </button>

            {/* Divider */}
            <div className="flex items-center my-8">
              <div className="flex-1 h-px bg-slate-800"></div>

              <span className="px-5 text-slate-400 text-lg">
                Already a member?
              </span>

              <div className="flex-1 h-px bg-slate-800"></div>
            </div>

            {/* Sign In Button */}
            <button onClick={()=>{
                navigate('/')
            }}
              className="w-full py-5 rounded-full border-2 border-orange-500 bg-[#1A1020] text-orange-300 text-xl font-medium hover:bg-orange-500/10 transition"
            >
              Sign In
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;