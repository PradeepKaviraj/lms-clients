'use client'

import { useSelector } from 'react-redux'
import { useRouter } from 'next/navigation'
import { RootState } from '@/store/Store'

const getTotalStudents = (batch: string) => {
  if (batch.includes('1st')) return 60
  if (batch.includes('2nd')) return 55
  return ""
}

export default function SessionTablePage() {
  const router = useRouter()

  const sessions = useSelector(
    (state: RootState) => state.college.sessions
  )

  return (
    <div className="p-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Session Creation</h2>

        <button
          onClick={() => router.push('/admin/calendar/create')}
          className="bg-[#002582] text-white px-12 py-3 rounded-xl text-sm"
        >
          + Add
        </button>
      </div>

      {/* Table */}
      {sessions.length === 0 ? (
        <div className="text-gray-500 mt-10">
          No sessions created yet.
        </div>
      ) : (
        <div className=" border border-l-0 border-r-0 border-t-0 border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full ">
            <thead className="bg-[#FDFDFD]">
              <tr className="text-left h-30 text-[20px] text-[#002582]">
                <th className="p-3">Topic</th>
                <th>Total Students</th>
                <th>Course</th>
                <th>Teacher</th>
                <th>Date</th>
                <th>Session</th>
              </tr>
            </thead>

            <tbody className="divide-y  divide-[#ECEAF3]">
              {sessions.map((s) => (
                <tr
                  key={s.id}
                  className="text-lg h-30 even:bg-gray-50"
                >
                  <td className="p-3">{s.title}</td>
                  <td>{getTotalStudents(s.batch || '')}</td>
                  <td>{s.course}</td>
                  <td>{s.staffName}</td>
                  <td>{s.date}</td>
                  <td>{s.sessionMode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      )}
    </div>
  )
}
