import React, { useRef, useState } from 'react'
import Hero from '../imgs/Landinghero.png'
import { 
  Shirt, 
  UtensilsCrossed, 
  Home, 
  Sparkles, 
  Sparkle, 
  Gem, 
  Laptop, 
  Grid, 
  ArrowRight, 
  UserPlus, 
  Search, 
  Store, 
  TrendingUp, 
  ShieldCheck, 
  Lock, 
  Layers, Eye 
} from 'lucide-react';
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";



const Landing = () => {
  const imgRef = useRef(null)
  const textRef = useRef()
  const organiserRef = useRef()
  const businessRef = useRef()
  const [activeRole, setActiveRole] = useState(''); 
  
  useGSAP(()=>{

    gsap.fromTo(imgRef.current,{
      x:500,
      opacity:0
    },{
      delay:0.2,
     x:0,
         duration:1.5,
         opacity:1
    
    })
    gsap.fromTo(textRef.current,{
      
      x:-500,
      opacity:0,
      
    },{
      delay:0.2,
      x:0,
      opacity:1,
      duration:1.5,
    })

    gsap.fromTo(organiserRef.current,{
      x:140,
      
      ease:'circ.inOut',
    },{
      delay:0.5,
      x:0,
      opacity:1,
    duration:1.3

    })
    gsap.fromTo(businessRef.current,{
      x:-140,
      
      ease:'elastic.out',
      
    },{
      delay:0.5,

      x:0,
      opacity:1,
      duration:1.3
    })
  },[])




  return (
    <>
    <div className="w-full mt-5 max-md:-mt-30 max-md:ml-[1px]   min-h-screen flex items-center justify-center md:p-12 font-sans selection:bg-indigo-100">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        
        <div ref={textRef} className="lg:col-span-5 space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-100 text-purple-700 px-3 py-1.5 rounded-full max-md:mt-10 text-xs font-semibold w-fit">
            🛍️ India's All-in-One Event & Stall Booking Platform
          </div>
          
          {/* Main Headings */}
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Organize Events.<br />
            <span className="text-indigo-600">Book Stalls. Grow Business.</span>
          </h1>
          
          <p className="text-gray-600 text-base md:text-lg max-w-lg leading-relaxed">
            SkyEvents connects Event Organisers with Businesses for stall bookings and better event experiences.
          </p>
          
          {/* Interactive Role Switcher Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Organiser Card */}
            <div ref={organiserRef}
              onClick={() => setActiveRole('organiser')}
              className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-start gap-3 ${
                activeRole === 'organiser' 
                  ? 'bg-purple-50/60 border-purple-300 ring-2 ring-purple-100 shadow-sm' 
                  : 'bg-white border-gray-100 hover:border-gray-300 shadow-sm'
              }`}
            >
              <div className="p-2 bg-purple-100 text-purple-700 rounded-lg text-lg shrink-0">👤</div>
              <div>
                <h4 className="text-sm font-bold text-purple-900">I'm an Event Organiser</h4>
                <p className="text-xs text-gray-500 mt-0.5 leading-snug">Organize events, manage stalls, vendors & grow your audience.</p>
              </div>
            </div>

            {/* Business Card */}
            <div ref={businessRef}
              onClick={() => setActiveRole('business')}
              className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-start gap-3 ${
                activeRole === 'business' 
                  ? 'bg-amber-50/60 border-amber-300 ring-2 ring-amber-100 shadow-sm' 
                  : 'bg-white border-gray-100 hover:border-gray-300 shadow-sm'
              }`}
            >
              <div className="p-2 bg-amber-100 text-amber-700 rounded-lg text-lg shrink-0">🎪</div>
              <div>
                <h4 className="text-sm font-bold text-amber-900">I'm a Business / Vendor</h4>
                <p className="text-xs text-gray-500 mt-0.5 leading-snug">Find events, book stalls & showcase your business.</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-xl shadow-md shadow-indigo-200 transition-colors text-sm">
              Get Started →
            </button>
            <button className="border border-indigo-200 bg-white hover:bg-slate-50 text-indigo-600 font-semibold py-3 px-8 rounded-xl transition-colors text-sm">
              Explore Events →
            </button>
          </div>

          {/* Trust Footnotes */}
        
        </div>

       
       <div className='w-193 '>
        <img ref={imgRef} src={Hero} 
className='  max-md:hidden w-full' alt="" />
       </div>
       
        
      </div>
    </div>



<div className="w-full  -mt-25 bg-white font-sans py-12 px-4 sm:px-6 lg:px-8 text-[#1e1e2f]">
      
      {/* SECTION 1: Find Events By Business Category */}
      <section className="text-center mb-16">
        <h2 className="text-xl font-bold tracking-tight mb-1">Find Events By Business Category</h2>
        <p className="text-gray-400 text-sm mb-8">Book stalls at the best events that match your business</p>
        
        {/* Static Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 max-w-7xl mx-auto">
          
          {/* Category 1: Fashion & Clothing */}
          <div className="flex flex-col items-center justify-center p-4 border hover:scale-110 transition-transform duration-300 border-gray-100 rounded-xl shadow-sm hover:shadow-md  transition-shadow cursor-pointer bg-white">
            <div className="mb-3  p-2 bg-gray-50 rounded-lg">
              <Shirt className="w-6 h-6 text-purple-500" />
            </div>
            <span className="text-xs font-semibold text-gray-600 text-center">Fashion & Clothing</span>
          </div>

          {/* Category 2: Food & Beverages */}
          <div className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl shadow-sm hover:scale-110 transition-transform duration-300 hover:shadow-md transition-shadow cursor-pointer bg-white">
            <div className="mb-3 p-2 bg-gray-50 rounded-lg">
              <UtensilsCrossed className="w-6 h-6 text-orange-500" />
            </div>
            <span className="text-xs font-semibold text-gray-600 text-center">Food & Beverages</span>
          </div>

          {/* Category 3: Home Decor */}
          <div className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl shadow-sm hover:scale-110 transition-transform duration-300 hover:shadow-md transition-shadow cursor-pointer bg-white">
            <div className="mb-3 p-2 bg-gray-50 rounded-lg">
              <Home className="w-6 h-6 text-teal-600" />
            </div>
            <span className="text-xs font-semibold text-gray-600 text-center">Home Decor</span>
          </div>

          {/* Category 4: Handicrafts */}
          <div className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow hover:scale-110 transition-transform duration-300 cursor-pointer bg-white">
            <div className="mb-3 p-2 bg-gray-50 rounded-lg">
              <Sparkles className="w-6 h-6 text-pink-500" />
            </div>
            <span className="text-xs font-semibold text-gray-600 text-center">Handicrafts</span>
          </div>

          {/* Category 5: Beauty & Wellness */}
          <div className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl shadow-sm hover:scale-110 transition-transform duration-300 hover:shadow-md transition-shadow cursor-pointer bg-white">
            <div className="mb-3 p-2 bg-gray-50 rounded-lg">
              <Sparkle className="w-6 h-6 text-rose-400" />
            </div>
            <span className="text-xs font-semibold text-gray-600 text-center">Beauty & Wellness</span>
          </div>

          {/* Category 6: Jewellery */}
          <div className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow hover:scale-110 transition-transform duration-300 cursor-pointer bg-white">
            <div className="mb-3 p-2 bg-gray-50 rounded-lg">
              <Gem className="w-6 h-6 text-blue-400" />
            </div>
            <span className="text-xs font-semibold text-gray-600 text-center">Jewellery</span>
          </div>

          {/* Category 7: Electronics */}
          <div className="flex flex-col items-center justify-center p-4 border border-gray-100 rounded-xl shadow-sm hover:shadow-md transition-shadow hover:scale-110 transition-transform duration-300 cursor-pointer bg-white">
            <div className="mb-3 p-2 bg-gray-50 rounded-lg">
              <Laptop className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs font-semibold text-gray-600 text-center">Electronics</span>
          </div>
          
          {/* View All Button Block */}
          <div className="flex flex-col items-center justify-center p-4 border border-purple-100 rounded-xl bg-purple-50/30 hover:bg-purple-50 hover:scale-110 transition-transform duration-300 transition-colors cursor-pointer">
            <div className="mb-3 p-2 bg-white rounded-lg shadow-sm">
              <Grid className="w-6 h-6 text-[#5b3ae1]" />
            </div>
            <span className="text-xs font-bold text-[#5b3ae1] text-center">View All Categories</span>
          </div>

        </div>
      </section>


      {/* SECTION 2: How It Works */}
      <section className="text-center mb-16 max-w-7xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight mb-1">How It Works</h2>
        <p className="text-gray-400 text-sm mb-10">Simple steps to create events and book stalls</p>
        
        {/* Steps Flow Timeline Container */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-2">
          
          {/* Step 1 */}
          <div className="flex items-start bg-white p-5 border hover:rotate-x-360  hover:scale-110 transition-transform duration-1000 border-gray-100 rounded-2xl shadow-sm w-full max-w-sm lg:max-w-[260px] text-left">
            <div className="p-3 bg-purple-50 rounded-full mr-4 flex-shrink-0">
              <UserPlus className="w-6 h-6 text-[#5b3ae1]" />
            </div>
            <div>
              <h3 className="text-sm font-bold flex items-center gap-1 mb-1">
                <span className="text-[#5b3ae1] font-extrabold">1</span> Create or Join
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">Organisers create events, businesses sign up.</p>
            </div>
          </div>

          {/* Arrow 1 */}
          <div className="hidden lg:flex items-center justify-center text-gray-300 mx-2">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Step 2 */}
          <div className="flex items-start bg-white p-5 hover:rotate-x-360  hover:scale-110 transition-transform duration-1000 border border-gray-100 rounded-2xl shadow-sm w-full max-w-sm lg:max-w-[260px] text-left">
            <div className="p-3 bg-purple-50 rounded-full mr-4 flex-shrink-0">
              <Search className="w-6 h-6 text-[#5b3ae1]" />
            </div>
            <div>
              <h3 className="text-sm font-bold flex items-center gap-1 mb-1">
                <span className="text-[#5b3ae1] font-extrabold">2</span> List or Discover
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">Organisers list events, businesses discover & filter.</p>
            </div>
          </div>

          {/* Arrow 2 */}
          <div className="hidden lg:flex items-center justify-center text-gray-300 mx-2">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Step 3 */}
          <div className="flex items-start bg-white p-5 border border-gray-100 rounded-2xl hover:rotate-x-360  hover:scale-110 transition-transform duration-1000 shadow-sm w-full max-w-sm lg:max-w-[260px] text-left">
            <div className="p-3 bg-purple-50 rounded-full mr-4 flex-shrink-0">
              <Store className="w-6 h-6 text-[#5b3ae1]" />
            </div>
            <div>
              <h3 className="text-sm font-bold flex items-center gap-1 mb-1">
                <span className="text-[#5b3ae1] font-extrabold">3</span> Book Stalls
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">Businesses book stalls seamlessly online.</p>
            </div>
          </div>

          {/* Arrow 3 */}
          <div className="hidden lg:flex items-center justify-center text-gray-300 mx-2">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Step 4 */}
          <div className="flex items-start bg-white p-5 hover:rotate-x-360  hover:scale-110 transition-transform duration-1000 border border-gray-100 rounded-2xl shadow-sm w-full max-w-sm lg:max-w-[260px] text-left">
            <div className="p-3 bg-purple-50 rounded-full mr-4 flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-[#5b3ae1]" />
            </div>
            <div>
              <h3 className="text-sm font-bold flex items-center gap-1 mb-1">
                <span className="text-[#5b3ae1] font-extrabold">4</span> Grow Together
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">Successful events, stronger business growth.</p>
            </div>
          </div>

        </div>
      </section>


      {/* SECTION 3: Why SkyEvents Feature Banner */}
      <section className="max-w-7xl mx-auto">
        <div className="bg-[#f9f8ff] border border-purple-100/50 rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          {/* Brand Logo Header */}
          <div className="flex-shrink-0">
            <h2 className="text-lg font-bold tracking-tight">
              Why <span className="text-[#5b3ae1]">SkyEvents?</span>
            </h2>
          </div>

          {/* Static Badges Container */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 w-full lg:w-auto flex-grow justify-items-start lg:justify-items-end">
            
            {/* Badge 1 */}
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white rounded-lg border border-purple-100 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-[#5b3ae1]" />
              </div>
              <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">Verified Organisers</span>
            </div>

            {/* Badge 2 */}
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white rounded-lg border border-purple-100 shadow-sm">
                <Lock className="w-5 h-5 text-[#5b3ae1]" />
              </div>
              <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">Secure Payments</span>
            </div>

            {/* Badge 3 */}
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white rounded-lg border border-purple-100 shadow-sm">
                <Layers className="w-5 h-5 text-[#5b3ae1]" />
              </div>
              <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">Easy Stall Management</span>
            </div>

            {/* Badge 4 */}
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white rounded-lg border border-purple-100 shadow-sm">
                <Eye className="w-5 h-5 text-[#5b3ae1]" />
              </div>
              <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">Better Visibility for Business</span>
            </div>

          </div>

        </div>
      </section>

    </div>
    </>
  );
}

export default Landing
