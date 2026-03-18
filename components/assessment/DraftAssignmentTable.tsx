'use client'

import { useState } from 'react'
import DataTable from '@/components/common/DataTable'
import TableRow from '@/components/common/TableRow'
import TableCell from '@/components/common/TableCell'
import { Assignment } from './types'

export default function DraftAssignmentTable({
  data,
  kind
}: {
  data: Assignment[]
  kind: 'assignment' | 'test'
}) {

  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <DataTable
      columns={[
        'Batch Name',
        'Topic',
        'Course',
        'Teacher',
        kind === 'assignment' ? 'Assignment' : 'Test',
        'Duration',
        'Status',
      ]}
    >
      {data.map((item) => (
        <TableRow
          key={item.id}
          selected={selectedId === item.id}
          onClick={() => setSelectedId(item.id)}
        >
          <TableCell>{item.batch}</TableCell>
          <TableCell>{item.topic}</TableCell>
          <TableCell>{item.course}</TableCell>
          <TableCell>{item.teacher}</TableCell>
          <TableCell>{item.title}</TableCell>
          <TableCell>{item.duration}</TableCell>

          <TableCell className="text-orange-500 font-medium">
            Draft
          </TableCell>
        </TableRow>
      ))}
    </DataTable>
  )
}
