import React from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router";

const Navbar = () => {
   let navigate = useNavigate()
  return (
   <nav className="w-full bg-[#020B2D] px-8 py-3 flex items-center justify-between">

  {/* Logo */}
  <div className="flex items-center gap-3 bg-gradient-to-r from-orange-500 to-pink-500 px-4 py-2 rounded-full">
    
    <div className="w-9 h-9 rounded-full bg-[#3A1C16] flex items-center justify-center text-white font-bold text-sm">
      CV
    </div>

    <h1 className="text-white text-xl font-bold tracking-[3px]">
      CINEVIEW
    </h1>
  </div>

  {/* Nav Links */}
  <ul className="hidden md:flex items-center gap-10 text-gray-300 text-sm font-medium">
    <li className="cursor-pointer hover:text-white">Home</li>
    <li className="cursor-pointer hover:text-white">Favorites</li>
    <li className="cursor-pointer hover:text-white">Profile</li>
  </ul>

  {/* Right Side */}
  <div className="flex items-center gap-3">

    <button className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-white">
      <Search size={18} />
    </button>

    <button onClick={
        ()=>{
            navigate('/')
        }
    } className="px-5 py-2 text-sm border border-orange-500 text-orange-400 rounded-full">
      Sign in
    </button>

    <button className="px-5 py-2 text-sm rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-medium">
      Get started
    </button>

  </div>
</nav>
  );
};

export default Navbar;