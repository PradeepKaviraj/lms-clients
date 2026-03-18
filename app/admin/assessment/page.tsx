'use client'

import { useSelector } from 'react-redux'
import { useState } from 'react'
import { RootState } from '../../../store/Store'
import AssignmentListTable from '../../../components/assessment/AssignmentListTable'
import DraftAssignmentTable from '../../../components/assessment/DraftAssignmentTable'
import { Assignment } from '../../../components/assessment/types'
import { useRouter } from 'next/navigation'

export default function AssessmentPage() {
  const router = useRouter()

  const collegeId = useSelector(
    (s: RootState) => s.college.collegeId
  )

  const data: Assignment[] = useSelector(
    (s: RootState) => s.assessment.byCollege[collegeId] || []
  )

  const [kind, setKind] = useState<'assignment' | 'test'>('assignment')
  const [tab, setTab] = useState<'all' | 'draft'>('all')

  const kindFiltered = data.filter(d => d.kind === kind)
  const published = kindFiltered.filter(d => d.status === 'published')
  const drafts = kindFiltered.filter(d => d.status === 'draft')

  return (
    <div className="p-6 space-y-6">

      {/* TOP BAR */}
      <div className="flex justify-between items-center">

        {/* Assignment / Test Toggle */}
        <div className="flex bg-gray-100 rounded-full p-1">
          <button
            onClick={() => setKind('assignment')}
            className={`px-6 py-2 rounded-full ${
              kind === 'assignment'
                ? 'bg-[#002582] text-white'
                : 'text-gray-600'
            }`}
          >
            Assignment
          </button>

          <button
            onClick={() => setKind('test')}
            className={`px-6 py-2 rounded-full ${
              kind === 'test'
                ? 'bg-[#002582] text-white'
                : 'text-gray-600'
            }`}
          >
            Tests
          </button>
        </div>

        {/* CREATE BUTTON */}
        <button
          onClick={() =>
            router.push(`/admin/assessment/create?kind=${kind}`)
          }
          className="bg-[#002582] text-white text-xl px-9 py-2 rounded-xl"
        >
          + Create
        </button>
      </div>

      {/* ALL / DRAFT */}
      <div className="flex gap-10 border-b text-xl font-semibold">
        <button
          onClick={() => setTab('all')}
          className={`pb-2 ${
            tab === 'all'
              ? 'border-b-2 border-[#002582] text-[#002582]'
              : 'text-gray-500'
          }`}
        >
          All
        </button>

        <button
          onClick={() => setTab('draft')}
          className={`pb-2 ${
            tab === 'draft'
              ? 'border-b-2 border-[#002582] text-[#002582]'
              : 'text-gray-500'
          }`}
        >
          Draft
        </button>
      </div>

      {/* TABLES */}
      {tab === 'all' && (
        <AssignmentListTable data={published} kind={kind} />
      )}

      {tab === 'draft' && (
        <DraftAssignmentTable data={drafts} kind={kind} />
      )}
    </div>
  )
}
