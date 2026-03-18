// "use client";

// import { ChevronDown } from 'lucide-react';
// import React, { useState } from 'react'
// type College = 'SSMRV' | 'JAIN';

// const Dropdown = () => {
//     const [selectedCollege, setSelectedCollege] = useState<College>('SSMRV');
//     const [isCollegeDropdownOpen, setIsCollegeDropdownOpen] = useState(false);
//     return (
//         <div>
//             <div className="p-4 border-b relative">
//                 <button
//                     onClick={() => setIsCollegeDropdownOpen(!isCollegeDropdownOpen)}
//                     className="w-full flex items-center justify-between px-4 py-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
//                 >
//                     <span className="font-semibold text-gray-800">{selectedCollege}</span>
//                     <ChevronDown className={`w-5 h-5 transition-transform ${isCollegeDropdownOpen ? 'rotate-180' : ''}`} />
//                 </button>

//                 {isCollegeDropdownOpen && (
//                     <div className="absolute top-20 left-4 right-4 bg-white border rounded-lg shadow-lg z-10">
//                         {(['SSMRV', 'JAIN'] as College[]).map((college) => (
//                             <button
//                                 key={college}
//                                 onClick={() => {
//                                     setSelectedCollege(college);
//                                     setIsCollegeDropdownOpen(false);
//                                 }}
//                                 className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors ${selectedCollege === college ? 'bg-blue-50 text-blue-600 font-semibold' : ''}`}
//                             >
//                                 {college}
//                             </button>
//                         ))}
//                     </div>
//                 )}
//             </div>
//         </div>
//     )
// }

// export default Dropdown



'use client'

import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../../store/Store'
import { setCollegeId } from '../../store/CollegeSlice'
import { IoIosArrowDown } from 'react-icons/io'



export default function Dropdown() {
  const dispatch = useDispatch()

  const collegeId = useSelector(
    (state: RootState) => state.college.collegeId
  )

  return (
    <div className="relative ml-5 w-[90%]">
      <select
        value={collegeId}
        onChange={(e) => dispatch(setCollegeId(e.target.value))}
        className="
      w-full
      bg-[#F6F6F6]
      px-5
      py-4
      pr-12
      text-lg
      font-bold
      text-[#444444]
      rounded-2xl
      appearance-none
      outline-none
      cursor-pointer
    "
      >
        <option value="SSMRV">SSMRV</option>
        <option value="RVCE">RVCE</option>
        <option value="BMS">BMS</option>
      </select>

      {/* Dropdown icon (visual only) */}
      <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[#1B48BB]">
        <IoIosArrowDown size={20} />
      </span>
    </div>

  )
}

