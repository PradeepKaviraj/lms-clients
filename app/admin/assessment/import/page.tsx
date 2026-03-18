'use client'

import { useSelector } from 'react-redux'
import { RootState } from '@/store/Store'
import { useEffect, useState } from 'react'
import * as XLSX from 'xlsx'

type Question = {
  question: string
  option1?: string
  option2?: string
  option3?: string
  option4?: string
  correct?: string
}

export default function ImportPage() {

  const file = useSelector((s: RootState) => s.assessment.importFile)

  const [questions, setQuestions] = useState<Question[]>([])

  useEffect(() => {

    if (!file) return

    const reader = new FileReader()
    
    reader.onload = (evt) => {

      const data = new Uint8Array(evt.target?.result as ArrayBuffer)
      const workbook = XLSX.read(data, { type: 'array' })

      const sheet = workbook.Sheets[workbook.SheetNames[0]]
      const json = XLSX.utils.sheet_to_json(sheet)

      setQuestions(json as Question[])
    }

    reader.readAsArrayBuffer(file)

  }, [file])

  if (!file) return <div className="p-10">No uploaded file</div>

  return (
    <div className="p-10 space-y-6">

      <h2 className="text-xl font-semibold">Import Questions</h2>
      <p>Uploaded File: {file.name}</p>

      {/* QUESTIONS PREVIEW */}
      {questions.map((q, i) => (
        <div key={i} className="border rounded-xl p-6 space-y-3">

          <p className="font-medium">
            Q{i + 1}. {q.question}
          </p>

          {q.option1 && (
            <ul className="space-y-1">
              <li>A. {q.option1}</li>
              <li>B. {q.option2}</li>
              <li>C. {q.option3}</li>
              <li>D. {q.option4}</li>
            </ul>
          )}

        </div>
      ))}

    </div>
  )
}
