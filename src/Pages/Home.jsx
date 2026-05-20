import React from 'react'
import { CalendarDays, Store, CheckSquare, TrendingUp, House,Users,
  Search,
  UsersRound,
  ShieldCheck,
  CreditCard,
  StoreIcon,
  Eye,
 } from 'lucide-react';
import heroimg from '../imgs/Homehero.png'
import {
  UtensilsCrossed,
  Shirt,
  
  Palette,
  HeartPulse,
  Laptop,
  BookOpen,
  Sprout,
  Ellipsis,
   
  

} from "lucide-react";

const Home = () => {
  return(
      <>
    <div className='flex'>
      <section className="max-w-[800px]  mx-auto px-6 ml-3 font-sans">
      {/* Main Headline */}
      <h1 className=" text-[50px] max-md:text-[45px] font-extrabold leading-[1] mt-20 tracking-tight text-[#1E1E24] ">
        Discover <span className="text-[#5A27D5]">Events.</span><br />
        Book <span className="text-[#5A27D5]">Stalls.</span><br />
        Grow Your Business.
      </h1>

      {/* Subheading Description */}
      <p className="text-lg text-[#6C727F] font-normal leading-relaxed max-w-[600px] mt-2">
        The all-in-one platform connecting Event Organisers with Stall Owners & Small Businesses.
      </p>

      {/* Primary and Secondary CTA Buttons */}
      <div className="flex flex-wrap gap-4 mt-5 ">
        <button className="inline-flex items-center gap-3 px-7 py-3.5 rounded-lg text-base font-semibold bg-[#5A27D5] text-white border border-[#5A27D5] hover:bg-[#451cb3] hover:border-[#451cb3] transition-all cursor-pointer">
          <CalendarDays className="w-5 h-5" /> Explore Events
        </button>
        <button className="inline-flex items-center gap-3 px-7 py-3.5 rounded-lg text-base font-semibold bg-white text-[#1E1E24] border border-[#E2E8F0] hover:bg-[#f8fafc] hover:border-[#cbd5e1] transition-all cursor-pointer">
          <Store className="w-5 h-5" /> List Your Business / Stall
        </button>
      </div>

      {/* Trust Grid Footer Coded Directly */}
      <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 mt-5">
        
        {/* Feature 1: Verified Organisers */}
        <div className="flex items-start gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#E6F7ED] text-[#22C55E]">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[0.95rem] font-bold text-[#1E1E24] mb-0.5">Verified Organisers</h3>
            <p className="text-[0.85rem] text-[#6C727F]">Trusted & verified events</p>
          </div>
        </div>

        {/* Feature 2: Secure Bookings */}
        <div className="flex items-start gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#EEF2FF] text-[#5A27D5]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[0.95rem] font-bold text-[#1E1E24] mb-0.5">Secure Bookings</h3>
            <p className="text-[0.85rem] text-[#6C727F]">Safe & hassle-free</p>
          </div>
        </div>

        {/* Feature 3: Grow Your Reach */}
        <div className="flex items-start gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#FFF1F2] text-[#F43F5E]">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-[0.95rem] font-bold text-[#1E1E24] mb-0.5">Grow Your Reach</h3>
            <p className="text-[0.85rem] text-[#6C727F]">Get more visibility</p>
          </div>
        </div>

      </div>
    </section>

    <div className='mt-20 max-md:hidden'>
        <img src={heroimg} className='w-220 h-100' alt="" />
    </div>
    </div>


       <div className='mt-15'>
        <div className='flex justify-center text-[20px] font-bold'>Find events by Buseiness Category</div>
        <div className='flex  justify-center'>Book stall at the best event that match your Business</div>
       </div>

       <div className="w-full mt-10 rounded-2xl border border-gray-200 bg-white p-6">

      {/* Top */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">
          Popular Categories
        </h2>

        <button className="text-sm font-medium text-purple-600 transition-all duration-300 hover:text-purple-800 hover:scale-105 active:scale-95">
          View All
        </button>
      </div>

      {/* Categories */}
      <div className="flex items-center justify-between gap-5 h-25 overflow-x-auto">

        {/* Food */}
        <div className="group flex min-w-[90px] cursor-pointer flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 active:scale-95">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-green-200 group-hover:shadow-lg">
            <UtensilsCrossed size={18} />
          </div>

          <p className="text-center text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-black">
            Food & Beverages
          </p>
        </div>

        {/* Fashion */}
        <div className="group flex min-w-[90px] cursor-pointer flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 active:scale-95">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 text-pink-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-pink-200 group-hover:shadow-lg">
            <Shirt size={18} />
          </div>

          <p className="text-center text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-black">
            Fashion & Clothing
          </p>
        </div>

        {/* Home */}
        <div className="group flex min-w-[90px] cursor-pointer flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 active:scale-95">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 text-yellow-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-yellow-200 group-hover:shadow-lg">
            <House size={18} />
          </div>

          <p className="text-center text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-black">
            Home & Living
          </p>
        </div>

        {/* Handicrafts */}
        <div className="group flex min-w-[90px] cursor-pointer flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 active:scale-95">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-100 text-purple-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-purple-200 group-hover:shadow-lg">
            <Palette size={18} />
          </div>

          <p className="text-center text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-black">
            Handicrafts
          </p>
        </div>

        {/* Beauty */}
        <div className="group flex min-w-[90px] cursor-pointer flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 active:scale-95">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-pink-100 text-pink-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-pink-200 group-hover:shadow-lg">
            <HeartPulse size={18} />
          </div>

          <p className="text-center text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-black">
            Beauty & Wellness
          </p>
        </div>

        {/* Electronics */}
        <div className="group flex min-w-[90px] cursor-pointer flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 active:scale-95">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-200 group-hover:shadow-lg">
            <Laptop size={18} />
          </div>

          <p className="text-center text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-black">
            Electronics
          </p>
        </div>

        {/* Books */}
        <div className="group flex min-w-[90px] cursor-pointer flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 active:scale-95">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-100 text-yellow-600 transition-all duration-300 group-hover:scale-110 group-hover:bg-yellow-200 group-hover:shadow-lg">
            <BookOpen size={18} />
          </div>

          <p className="text-center text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-black">
            Books & Stationery
          </p>
        </div>

        {/* Plants */}
        <div className="group flex min-w-[90px] cursor-pointer flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 active:scale-95">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-green-200 group-hover:shadow-lg">
            <Sprout size={18} />
          </div>

          <p className="text-center text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-black">
            Plants & Gardening
          </p>
        </div>

        {/* More */}
        <div className="group flex min-w-[90px] cursor-pointer flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 active:scale-95">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-all duration-300 group-hover:scale-110 group-hover:bg-gray-200 group-hover:shadow-lg">
            <Ellipsis size={18} />
          </div>

          <p className="text-center text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-black">
            More
          </p>
        </div>

      </div>
    </div>






    <div className="w-full bg-white px-6 py-16 flex flex-col items-center">

  {/* Heading */}
  <div className="flex flex-col items-center mb-12">
    <h1 className="text-[34px] font-bold text-[#2B2B3A]">
      How It Works
    </h1>

    <p className="text-[#8B8B9B] text-[15px] mt-1">
      Simple steps to create events and book stalls
    </p>
  </div>

  {/* Steps */}
  <div className="w-full max-w-[1250px] flex items-center justify-between gap-5 flex-wrap xl:flex-nowrap">

    {/* Card 1 */}
    <div className="group flex-1 min-w-[260px] border border-[#EEE7FF] rounded-[26px] bg-white px-5 py-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="w-[60px] h-[60px] rounded-full bg-[#F5EEFF] flex items-center justify-center">
        <Users
          size={28}
          className="text-[#7C3AED] transition-all duration-300 group-hover:scale-110"
        />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <span className="text-[#7C3AED] text-[22px] font-bold">
            1
          </span>

          <h2 className="text-[16px] font-semibold text-[#2B2B3A]">
            Create or Join
          </h2>
        </div>

        <p className="text-[13px] text-[#8B8B9B] leading-[20px] mt-1">
          Organisers create events,
          <br />
          businesses sign up.
        </p>
      </div>
    </div>

    {/* Arrow */}
    <div className="hidden xl:block text-[#B794F4] text-[28px]">
      →
    </div>

    {/* Card 2 */}
    <div className="group flex-1 min-w-[260px] border border-[#EEE7FF] rounded-[26px] bg-white px-5 py-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="w-[60px] h-[60px] rounded-full bg-[#F5EEFF] flex items-center justify-center">
        <Search
          size={28}
          className="text-[#7C3AED] transition-all duration-300 group-hover:scale-110"
        />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <span className="text-[#7C3AED] text-[22px] font-bold">
            2
          </span>

          <h2 className="text-[16px] font-semibold text-[#2B2B3A]">
            List or Discover
          </h2>
        </div>

        <p className="text-[13px] text-[#8B8B9B] leading-[20px] mt-1">
          Organisers list events,
          <br />
          businesses discover & filter.
        </p>
      </div>
    </div>

    {/* Arrow */}
    <div className="hidden xl:block text-[#B794F4] text-[28px]">
      →
    </div>

    {/* Card 3 */}
    <div className="group flex-1 min-w-[260px] border border-[#EEE7FF] rounded-[26px] bg-white px-5 py-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="w-[60px] h-[60px] rounded-full bg-[#F5EEFF] flex items-center justify-center">
        <Store
          size={28}
          className="text-[#7C3AED] transition-all duration-300 group-hover:scale-110"
        />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <span className="text-[#7C3AED] text-[22px] font-bold">
            3
          </span>

          <h2 className="text-[16px] font-semibold text-[#2B2B3A]">
            Book Stalls
          </h2>
        </div>

        <p className="text-[13px] text-[#8B8B9B] leading-[20px] mt-1">
          Businesses book stalls
          <br />
          seamlessly online.
        </p>
      </div>
    </div>

    {/* Arrow */}
    <div className="hidden xl:block text-[#B794F4] text-[28px]">
      →
    </div>

    {/* Card 4 */}
    <div className="group flex-1 min-w-[260px] border border-[#EEE7FF] rounded-[26px] bg-white px-5 py-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      <div className="w-[60px] h-[60px] rounded-full bg-[#F5EEFF] flex items-center justify-center">
        <UsersRound
          size={28}
          className="text-[#7C3AED] transition-all duration-300 group-hover:scale-110"
        />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <span className="text-[#7C3AED] text-[22px] font-bold">
            4
          </span>

          <h2 className="text-[16px] font-semibold text-[#2B2B3A]">
            Grow Together
          </h2>
        </div>

        <p className="text-[13px] text-[#8B8B9B] leading-[20px] mt-1">
          Successful events,
          <br />
          stronger business growth.
        </p>
      </div>
    </div>
  </div>

  {/* Bottom Box */}
  <div className="w-full max-w-[1250px] mt-10 border border-[#EEE7FF] bg-[#FAF7FF] rounded-[28px] px-8 py-7 flex flex-wrap items-center justify-between gap-6">

    <h2 className="text-[#7C3AED] font-bold text-[24px]">
      Why SkyEvents?
    </h2>

    {/* Feature 1 */}
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
        <ShieldCheck size={20} className="text-[#7C3AED]" />
      </div>

      <span className="text-[#4B4B5A] font-medium">
        Verified Organisers
      </span>
    </div>

    {/* Feature 2 */}
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
        <CreditCard size={20} className="text-[#7C3AED]" />
      </div>

      <span className="text-[#4B4B5A] font-medium">
        Secure Payments
      </span>
    </div>

    {/* Feature 3 */}
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
        <StoreIcon size={20} className="text-[#7C3AED]" />
      </div>

      <span className="text-[#4B4B5A] font-medium">
        Easy Stall Management
      </span>
    </div>

    {/* Feature 4 */}
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
        <Eye size={20} className="text-[#7C3AED]" />
      </div>

      <span className="text-[#4B4B5A] font-medium">
        Better Visibility for Business
      </span>
    </div>
  </div>
</div>


    
    </>
  )
}

export default Home
