import React from 'react'
import logo from '../imgs/logo.png'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Logs, TextAlignStart, X } from "lucide-react";


const Navbar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  console.log(location);
  


  return (
    <nav className="w-full border-b top-0 fixed  backdrop-blur-2xl z-100 to-transparent border-gray-200  px-8 max-md:px-1 max-md:py-2 py-3">
      <div className="flex items-center max-md:justify-between justify-between">

        {/* LEFT */}
        <div className="flex items-center  gap-12">
      

          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2">

          <div className='hidden max-md:block '>
      <TextAlignStart />
      </div>

           <img src={logo} className='h-10  max-md:h-10 ' alt="" />
            <div>
              <h1 className="text-2xl max-md:text-[18px] font-bold  leading-none">
                <span className="text-gray-800">Sky</span>
                <span className="text-purple-600">Events</span>
              </h1>

              <p className="text-[10px] text-gray-500 max-md:hidden">
                Events. Connections. Growth.
              </p>
            </div>
          </Link>

         
        </div>

          {/* CENTER LINKS */}
         <div className="flex max-md:hidden items-center gap-10 text-[15px] font-medium text-gray-700">

             <Link
        to="/home"
        className={`transition hover:text-purple-600 ${
          location.pathname === "/home"
            ? "text-purple-600 underline decoration-2 transition "
            : "text-gray-700"
        }`}
      >
        Home
      </Link>

      <Link
        to="/events"
        className={`transition hover:text-purple-600 ${
          location.pathname === "/events"
            ? "text-purple-600 underline decoration-2 transition "
            : "text-gray-700"
        }`}
      >
        Events
      </Link>

      <Link
        to="/organisers"
        className={`transition hover:text-purple-600 ${
          location.pathname === "/organisers"
            ? "text-purple-600 underline decoration-2 transition "
            : "text-gray-700"
        }`}
      >
        For Organisers
      </Link>

      <Link
        to="/business"
        className={`flex items-center gap-1 transition hover:text-purple-600 ${
          location.pathname === "/business"
            ? "text-purple-600 underline decoration-2 transition "
            : "text-gray-700"
        }`}
      >
        For Businesses
        <ChevronDown size={16} />
      </Link>

      <Link
        to="/how-it-works"
        className={`transition hover:text-purple-600 ${
          location.pathname === "/how-it-works"
            ? "text-purple-600 underline decoration-2 transition "
            : "text-gray-700"
        }`}
      >
        How It Works
      </Link>

      <Link
        to="/pricing"
        className={`transition hover:text-purple-600 ${
          location.pathname === "/pricing"
            ? "text-purple-600 underline decoration-2 transition "
            : "text-gray-700"
        }`}
      >
        Pricing
      </Link>

      <Link
        to="/resources"
        className={`flex items-center gap-1 transition hover:text-purple-600 ${
          location.pathname == "/resources"
            ? "text-purple-600 underline decoration-2 transition "
            : "text-gray-700"
        }`}
      >
        Resources
        <ChevronDown size={16} />
      </Link>
          </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          <button className="rounded-xl border border-purple-300 px-5 py-2 text-sm font-medium text-purple-600 max-md:hidden transition hover:bg-purple-50 active:scale-90 ">
            List Your Event
          </button>

          

          <button onClick={()=>{
            navigate('/auth')
          }} className="rounded-xl  active:scale-90 bg-purple-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-purple-700 max">
            Sign In
          </button>

         
        </div>
      </div>
    </nav>
  );
}

export default Navbar
