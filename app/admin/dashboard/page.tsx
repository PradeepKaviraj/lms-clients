'use client'

import { useSelector } from 'react-redux'
import type { RootState } from '../../../store/Store'
import { useEffect } from 'react'
import StatsCardRow from '@/components/stats/StatsCardsRow'
import BatchProgressChart from '@/components/charts/BatchProgressChart'
import SchedulePanel from '@/components/schedule/SchedulePanel'
import DashboardMain from '@/components/dashboard/DashboardMain'

export default function DashboardPage() {
  const collegeId = useSelector(
    (state: RootState) => state.college.collegeId
  )

  useEffect(() => {
    console.log('College changed:', collegeId)
  }, [collegeId])

  return (
    <div className="space-y-6 p-1 mt-[10] container mx-auto">

      {/* Header */}
      <div className="text-3xl">
        <h1>
          Welcome <span className="font-bold">{collegeId}!</span>
        </h1>
      </div>

      {/* Stats */}
      <StatsCardRow />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        <div className="lg:col-span-8">
          <BatchProgressChart />
        </div>

        <div className="lg:col-span-4 lg:row-span-2">
          <SchedulePanel />
        </div>

        <div className="lg:col-span-8">
          <DashboardMain />
        </div>

      </div>
    </div>


  )
}
