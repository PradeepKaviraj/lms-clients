import Image from 'next/image'
import { CiSearch } from 'react-icons/ci'
import { HiBell } from 'react-icons/hi'
import { IoMdSettings } from 'react-icons/io'
import profilePic from '../../public/placeholder.svg'
import { MdOutlineModeEditOutline } from 'react-icons/md'
import { IoMenu } from 'react-icons/io5'
import { Dispatch, SetStateAction } from 'react'
import { TiThMenu } from 'react-icons/ti'
interface TopNavbarProps {
  sidebarOpen: boolean;
  setSidebarOpen: Dispatch<SetStateAction<boolean>>;
}

const TopNavbar = ({ sidebarOpen, setSidebarOpen }: TopNavbarProps) => {
  return (
    <div className='min-h-20 relative border border-b-[#E0E0E0] border-l-0 flex items-center justify-between px-6'>
      <div className='font-bold flex gap-2 items-center'>
        {
          !sidebarOpen && (

            <button
              onClick={() => setSidebarOpen(prev => !prev)}
              className='mr-4 text-[#60636659] cursor-pointer'>
              <TiThMenu size={24} />
            </button>)}
        <h1 className="text-3xl text-[#303134]">Dashboard</h1>
      </div>
      <div className='relative flex items-center '>
        <div className="relative md:block hidden lg:w-90 ">
          <input
            type="text"
            placeholder="Search here..."
            className="w-full rounded-[10px] border border-[#EEEEEE] px-4 py-2 pr-10 text-sm outline-none"
          />


          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[#717579] text-xl cursor-pointer">
            <CiSearch size={25} />
          </button>
        </div>

        <div className='pl-9 flex flex-row gap-6 text-[#717579] '>
          <div className='relative hover:bg-amber-400 cursor-pointer'>
            <HiBell size={25} />
            <div>
              <span className='absolute top-[-17] bg-[#002582] outline-2 w-6 rounded-full flex items-center justify-center right-[-6] text-white'>8</span>
            </div>
          </div>
          <div className='hover:bg-amber-400 cursor-pointer'>
            <IoMdSettings size={25} />
          </div>

        </div>
      </div>
      <div className='flex gap-5'>
        {/* Profile Image */}
        <div>
          <Image src={profilePic} alt="Profile" width={40} height={40} />
        </div>
        <div className='flex relative flex-col '>
          <h1 className='inline-block text-lg font-bold'>Admin</h1>
          <p className='inline-block text-sm text-[#303134]'>@admin_nexlearn</p>
          <button className='absolute top-0 right-0 text-[#A3A3A3]'>
            <MdOutlineModeEditOutline size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default TopNavbar