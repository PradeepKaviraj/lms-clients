'use client' // 🟡 REQUIRED (NEW)

import Link from 'next/link' // 🟡 NEW
import { usePathname } from 'next/navigation' // 🟡 NEW

import { IoMdHome } from 'react-icons/io'
import { BsLightningChargeFill } from 'react-icons/bs'
import { FaCalendar } from 'react-icons/fa'
import { MdEditDocument } from 'react-icons/md'
import { RiBarChart2Fill } from 'react-icons/ri'
import { HiUsers } from 'react-icons/hi'
import { Settings, LogOut } from 'lucide-react'
import Dropdown from '../Dropdown/Dropdown'
import { Dispatch, SetStateAction } from 'react'
import { TiThMenu } from 'react-icons/ti'

interface SidebarProps {
  setSidebarOpen: Dispatch<SetStateAction<boolean>>
}

const Sidebar = ({ setSidebarOpen }: SidebarProps) => {

  const pathname = usePathname()

  const linkClass = (path: string) =>
    `flex items-center gap-6 px-4 py-3 rounded-lg transition-colors
     ${pathname === path
      ? 'bg-[#002582] text-white'
      : 'text-[#717579] hover:bg-gray-50'
    }`

  return (
    <div className="pt-12 px-5 space-y-4 relative">

      <button
        onClick={() => setSidebarOpen(prev => !prev)}
        className="flex w-full px-5 pb-10 justify-end text-[#71757959] "
      >
        <TiThMenu size={24} />
      </button>

      <div className="">
        <Dropdown />
      </div>

      <nav className="text-xs flex-1 flex flex-col justify-center p-4 space-y-1">



        <Link href="/admin/dashboard" className={linkClass('/admin/dashboard')}>
          <IoMdHome size={22} />
          <span className="font-medium text-lg">Dashboard</span>
        </Link>

        <Link href="/admin/learning" className={linkClass('/admin/learning')}>
          <BsLightningChargeFill size={22} />
          <span className="font-medium text-lg">Learning</span>
        </Link>

        <Link href="/admin/calendar" className={linkClass('/admin/calendar')}>
          <FaCalendar size={20} />
          <span className="font-medium text-lg">Calendar</span>
        </Link>

        <Link href="/admin/assessment" className={linkClass('/admin/assessment')}>
          <MdEditDocument size={22} />
          <span className="font-medium text-lg">Assessment</span>
        </Link>

        <Link href="/admin/report" className={linkClass('/admin/report')}>
          <RiBarChart2Fill size={22} />
          <span className="font-medium text-lg">Report</span>
        </Link>

        <Link href="/admin/users" className={linkClass('/admin/users')}>
          <HiUsers size={22} />
          <span className="font-medium text-lg">Users</span>
        </Link>

      </nav>

      <div className="p-4 mt-20 border-t border-[#C4C4C4] space-y-2">

        <Link href="/admin/settings" className={linkClass('/admin/settings')}>
          <Settings size={22} />
          <span className="font-medium text-lg">Settings</span>
        </Link>

        <Link href="/logout" className={linkClass('/logout')}>
          <LogOut size={22} />
          <span className="font-medium text-lg">Log out</span>
        </Link>
      </div>
    </div>
  )
}

export default Sidebar
