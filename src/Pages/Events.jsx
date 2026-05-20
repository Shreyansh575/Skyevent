import React, { useState } from 'react'
import leftimg from '../imgs/Eventleft.png'
import rightimg from '../imgs/Eventright.png'
import { RotateCcw, Calendar, ChevronDown, Cross, X } from 'lucide-react';
import rightdownimg from '../imgs/Eventrightdown.png'

const Events = () => {
  const [location, setlocation] = useState('')
  const [sideshow, setsideshow] = useState(0)
  console.log(location);
  


  return (
    <div className=''>
      {/* Top Content */}
      <div className='flex mt-22 max-md:justify-normal justify-evenly'>
        <div >
            <img src={leftimg} className='w-80 opacity-50 -ml-20 max-md:hidden ' alt="" />
        </div>
        <div className=' max-md:'>
            <div className='flex font-bold text-[40px] max-md:text-[30px] max-md:w-110'>Discover&nbsp; <p className='text-[#5128cbf8] '> Events &  Book Stalls</p></div>
            <div className='flex justify-center font-medium text-[#6b6a6b] max-md:w-80'>Find events, exibitions, fairs & more. Book stall and grow your business</div>
            <div></div>
        </div>
        <div className='-mr-25'>
            <img src={rightimg} className='w-70 opacity-40 max-md:hidden' alt="" />

        </div>

      </div>


      <div className='flex  justify-evenly'>

    {/* Left Filter  */}
      <div className="w-[250px] ml-1 bg-white rounded-2xl border border-gray-100 p-5 shadow-2xl font-sans flex flex-col gap-6 text-[#1e1e2f]">
  
  {/* Header */}
  <div className="flex items-center justify-between border-b border-gray-50 pb-3">
    <h2 className="text-lg font-bold tracking-wide">Filters</h2>
    <button className="flex items-center gap-1.5 text-sm font-medium text-[#6366f1] hover:text-[#4f46e5] transition-colors">
      <RotateCcw size={14} className="stroke-[2.5]" />
      Reset
    </button>
  </div>
  

  {/* Location Section */}
  <div className="flex flex-col gap-3">
    <h3 className="text-[15px] font-bold tracking-wide">Location</h3>
    <div className="flex flex-col gap-3.5 pl-0.5">
      <label onClick={()=>{
        setlocation('India')
      }} className="flex items-center gap-3 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            name="location"
            defaultChecked
            className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
          />
          <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
          All India
        </span>
      </label>




      
      <label onClick={()=>{
        setsideshow(1)
      }} className="flex items-center gap-3 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            name="location"
            className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
          />
          <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
          Select State
        </span>
      </label>

      <div className={`${sideshow==1 ? 'block':'hidden'} 
  h-50 w-50 -mt-10 rounded-2xl    bg-[#FFFFFF] relative  overflow-hidden  mt-1
  `}>
    <div className='flex justify-center'>

    <input type="search" name="" className='border-1 mt-2 w-42 rounded-md   ' id="" />
    <div onClick={()=>setsideshow(0)} className='mt-2'>
      <X/>
    </div>
    </div>
    <div className='flex justify-center  '>
      <div className='grid  overflow-scroll h-42'>
        {['amritsar','lidhiyana ','jabalpur','jalandhar','majha','doaba','malwa','bhopal','indore','gwaliyr','Himachal Pradesh'].map((elem)=>{
          return(
            <div>
              {elem}
            </div>
          )
        })}
      </div>

    </div>

  </div>

      <label onClick={()=>{
        setsideshow(2)
      }} className="flex items-center gap-3 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            name="location"
            className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
          />
          <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
          Select City
        </span>
      </label>
    </div>
  </div>

  <div className={`${sideshow==2 ? 'block':'hidden'} 
  h-50 w-50 -mt-10 rounded-2xl    bg-[#FFFFFF] relative  overflow-hidden  mt-1
  `}>
    <div className='flex justify-center'>

    <input type="search" name="" className='border-1  w-42 rounded-md   ' id="" />
    <div onClick={()=>setsideshow(0)} className='mt-2'>
      <X/>
    </div>
    </div>
    <div className='flex justify-center  '>
      <div className='grid  overflow-scroll h-42'>
        {['amritsar','lidhiyana ','jabalpur','jalandhar','majha','doaba','malwa','bhopal','indore','gwaliyr','Himachal Pradesh'].map((elem)=>{
          return(
            <div>
              {elem}
            </div>
          )
        })}
      </div>

    </div>

  </div>

  <hr className="border-gray-100" />

  {/* Date Section */}
  <div className="flex flex-col gap-3">
    <h3 className="text-[15px] font-bold tracking-wide">Date</h3>
    <div className="flex flex-col gap-3.5 pl-0.5">
      <label className="flex items-center gap-3 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            name="date"
            defaultChecked
            className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
          />
          <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
          All Dates
        </span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            name="date"
            className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
          />
          <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
          Today
        </span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            name="date"
            className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
          />
          <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
          This Weekend
        </span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            name="date"
            className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
          />
          <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
          This Month
        </span>
      </label>
      
      <label className="flex items-center justify-between cursor-pointer group">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            <input
              type="radio"
              name="date"
              className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
            />
            <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
          </div>
          <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
            Custom Range
          </span>
        </div>
        <Calendar size={16} className="text-gray-400 mr-1" />
      </label>
    </div>
  </div>

  <hr className="border-gray-100" />

  {/* Event Type Section */}
  <div className="flex flex-col gap-3">
    <h3 className="text-[15px] font-bold tracking-wide">Event Type</h3>
    <div className="flex flex-col gap-3.5 pl-0.5">
      {['Exhibition', 'Festival', 'Community Event', 'Workshop', 'Concert'].map((type) => (
        <label key={type} className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            className="w-[18px] h-[18px] rounded border-gray-300 text-[#6366f1] focus:ring-0 focus:ring-offset-0 cursor-pointer accent-[#6366f1]"
          />
          <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
            {type}
          </span>
        </label>
      ))}
      
      <button className="flex items-center gap-1 text-sm font-semibold text-[#6366f1] hover:text-[#4f46e5] mt-1 self-start transition-colors">
        View More <ChevronDown size={16} />
      </button>
    </div>
  </div>

  <hr className="border-gray-100" />

  {/* Stall Availability Section */}
  <div className="flex flex-col gap-3">
    <h3 className="text-[15px] font-bold tracking-wide">Stall Availability</h3>
    <div className="flex flex-col gap-3.5 pl-0.5">
      <label className="flex items-center gap-3 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            name="stalls"
            defaultChecked
            className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
          />
          <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
          All Events
        </span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            name="stalls"
            className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
          />
          <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
          Stalls Available
        </span>
      </label>

      <label className="flex items-center gap-3 cursor-pointer group">
        <div className="relative flex items-center justify-center">
          <input
            type="radio"
            name="stalls"
            className="peer appearance-none w-[18px] h-[18px] rounded-full border border-gray-300 checked:border-[#6366f1] bg-white transition-all cursor-pointer"
          />
          <div className="w-2 h-2 rounded-full bg-[#6366f1] absolute opacity-0 peer-checked:opacity-100 transition-opacity" />
        </div>
        <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors">
          Few Stalls Left
        </span>
      </label>
    </div>
  </div>

  {/* Apply Button */}
  <button className="w-full py-2.5 mt-2 rounded-xl border-2 border-[#6366f1] text-[#6366f1] font-bold text-sm tracking-wide bg-white hover:bg-[#6366f1] hover:text-white transition-all duration-200 active:scale-[0.98]">
    Apply Filters
  </button>

</div>







<div className='w-245'>

</div>










{/* Updated by backend */}
<div>

</div>










{/* Left down png */}
<div>
      <img src={rightdownimg} className='h-[500px]  w-[250px] opacity-150 max-md:hidden' alt="" />
</div>
    </div>
    </div>
  )
}

export default Events
