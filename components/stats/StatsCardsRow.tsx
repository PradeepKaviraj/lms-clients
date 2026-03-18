'use client'

import { useSelector } from 'react-redux'
import type { RootState } from '../../store/Store'
import StatCard from '../stats/StatsCard'

export default function StatsCardRow() {
  const collegeId = useSelector(
    (state: RootState) => state.college.collegeId
  )

  type CollegeData = {
    batches: string
    courses: string
    teachers: string
    students: string
  }

  const dataMap: Record<string, CollegeData> = {
    SSMRV: {
      batches: '07',
      courses: '12',
      teachers: '12',
      students: '180',
    },
    RVCE: {
      batches: '10',
      courses: '18',
      teachers: '22',
      students: '450',
    },
    BMS: {
      batches: '05',
      courses: '09',
      teachers: '15',
      students: '260',
    },
  }

  const data = dataMap[collegeId]

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Batches"
        value={data.batches}
        variant="batches"
      />
      <StatCard
        title="Active Courses"
        value={data.courses}
        variant="courses"
      />
      <StatCard
        title="Total Teachers"
        value={data.teachers}
        variant="teachers"
      />
      <StatCard
        title="Total Students"
        value={data.students}
        variant="students"
      />
    </div>
  )
}
