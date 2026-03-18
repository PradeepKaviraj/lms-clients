'use client'

import { useSelector } from 'react-redux'
import { useState } from 'react'
import type { RootState } from '../../store/Store'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { RiArrowDropDownLine } from 'react-icons/ri'

interface ChartDataPoint {
  name: string
  day: string
  value: number
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function BatchProgressChart() {
  const collegeId = useSelector(
    (state: RootState) => state.college.collegeId
  )

  const [view, setView] = useState<'weekly' | 'monthly'>('weekly')

  const weeklyData: Record<string, ChartDataPoint[]> = {
    SSMRV: [
      { name: 'Batch 1', day: 'Mon', value: 40 },
      { name: 'Batch 2', day: 'Tue', value: 65 },
      { name: 'Batch 3', day: 'Wed', value: 50 },
      { name: 'Batch 4', day: 'Thu', value: 80 },
      { name: 'Batch 5', day: 'Fri', value: 55 },
      { name: 'Batch 6', day: 'Sat', value: 70 },
    ],
    RVCE: [
      { name: 'Batch 1', day: 'Mon', value: 60 },
      { name: 'Batch 2', day: 'Tue', value: 75 },
      { name: 'Batch 3', day: 'Wed', value: 68 },
      { name: 'Batch 4', day: 'Thu', value: 90 },
      { name: 'Batch 5', day: 'Fri', value: 72 },
      { name: 'Batch 6', day: 'Sat', value: 85 },
    ],
    BMS: [
      { name: 'Batch 1', day: 'Mon', value: 30 },
      { name: 'Batch 2', day: 'Tue', value: 45 },
      { name: 'Batch 3', day: 'Wed', value: 40 },
      { name: 'Batch 4', day: 'Thu', value: 55 },
      { name: 'Batch 5', day: 'Fri', value: 48 },
      { name: 'Batch 6', day: 'Sat', value: 60 },
    ],
  }

  const monthlyData: Record<string, ChartDataPoint[]> = {
    SSMRV: [
      { name: 'Week 1', day: 'Mon', value: 220 },
      { name: 'Week 2', day: 'Tue', value: 260 },
      { name: 'Week 3', day: 'Wed', value: 240 },
      { name: 'Week 4', day: 'Thu', value: 300 },
    ],
    RVCE: [
      { name: 'Week 1', day: 'Mon', value: 280 },
      { name: 'Week 2', day: 'Tue', value: 310 },
      { name: 'Week 3', day: 'Wed', value: 295 },
      { name: 'Week 4', day: 'Thu', value: 340 },
    ],
    BMS: [
      { name: 'Week 1', day: 'Mon', value: 180 },
      { name: 'Week 2', day: 'Tue', value: 210 },
      { name: 'Week 3', day: 'Wed', value: 200 },
      { name: 'Week 4', day: 'Thu', value: 230 },
    ],
  }

  const data =
    view === 'weekly'
      ? weeklyData[collegeId]
      : monthlyData[collegeId]

  return (
    <div className="bg-white rounded-xl p-5 border border-[#E7E7E7] h-[500px]">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-xl">Batch Progress</h3>

        {/* TOGGLE */}
        <div className="relative inline-block">
          <select
            value={view}
            onChange={(e) =>
              setView(e.target.value as 'weekly' | 'monthly')
            }
            className="
              appearance-none
              bg-white
              border border-gray-300
              rounded-lg
              px-4 py-2
              pr-10
              text-sm font-medium
              cursor-pointer
              focus:outline-none
              w-42
            "
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Last-Week</option>
          </select>

          {/* CUSTOM ARROW */}
          <span className="pointer-events-none bg-[#DBDBDB] rounded-full w-5 h-5 flex  justify-center absolute right-3 top-1/2 -translate-y-1/2 text-[#002582] ">
            <RiArrowDropDownLine size={20} />

          </span>
        </div>
      </div>

      {/* CHART */}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 10, right: 20, left: 1, bottom: 40 }}
        >
          <CartesianGrid
            horizontal
            vertical={false}
            strokeDasharray="3 6"
            stroke="#E5E7EB"
            
          />

          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
          />

          <YAxis yAxisId="value" hide />

          <YAxis
            yAxisId="day"
            dataKey="day"
            type="category"
            domain={DAYS}
            ticks={DAYS}
            interval={0}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip cursor={false} />

          <Bar
            yAxisId="value"
            dataKey="value"
            fill="#0B2C8F"
            barSize={60}
            stroke="none"   // ✅ ADD THIS
            focusable={false}
            radius={[50, 50, 50, 50]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
