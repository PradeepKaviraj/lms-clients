'use client'

import { useState } from 'react'
import TopNavbar from '@/components/layout/TopNavbar'
import Sidebar from '@/components/layout/Sidebar'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex min-h-screen">
      {sidebarOpen && (
        <div className="max-w-[18%] border-r border-[#E0E0E0] overflow-hidden">
          <Sidebar setSidebarOpen={setSidebarOpen} />
        </div>
      )}

      <div className="flex flex-col flex-1">
        <TopNavbar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
