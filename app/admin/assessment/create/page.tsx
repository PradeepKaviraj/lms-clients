'use client'

import { useDispatch, useSelector } from 'react-redux'
import { useRouter, useSearchParams } from 'next/navigation'
import { useRef, useState } from 'react'
import { addAssignment } from '@/store/AssessmentSlice'
import { RootState } from '@/store/Store'
import { IoIosArrowDown } from 'react-icons/io'
import { FaCalendarAlt } from 'react-icons/fa'
import UploadFile from '@/components/assessment/UploadFile'

export default function AssignmentDetailsForm() {
  const dateRef = useRef<HTMLInputElement>(null);

  const dispatch = useDispatch()
  const router = useRouter()
  const searchParams = useSearchParams()

  const collegeId = useSelector(
    (s: RootState) => s.college.collegeId
  )

  const kindParam =
    (searchParams.get('kind') as 'assignment' | 'test') || 'assignment'

  const [kind, setKind] = useState<'assignment' | 'test'>(kindParam)

  const [form, setForm] = useState({
    title: '',
    topic: '',
    course: '',
    batch: '',
    teacher: '',
    date: '',
    durationHrs: 'ex: 4 days',
    durationMin: '',
  })

  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleFileUpload = (file: File) => {
    if (file.size > 60 * 1024 * 1024) {
      alert('File size should not exceed 60MB')
      return
    }
    setUploadedFile(file)
  }

  const submit = (status: 'published' | 'draft') => {

    dispatch(
      addAssignment({
        id: Date.now().toString(),
        collegeId,
        kind,
        status,
        title: form.title,
        topic: form.topic,
        course: form.course,
        batch: form.batch,
        teacher: form.teacher,
        date: form.date,
        duration: `${form.durationHrs} hrs ${form.durationMin} mins`,
      })
    )

    if (uploadedFile) {
      sessionStorage.setItem('importFile', uploadedFile.name)
      router.push('/admin/assessment/import')
    } else {
      router.push('/admin/assessment')
    }
  }

  const inputClass =
    'flex-1 w-full max-w-[520px] h-[56px] border border-[#9F9F9F] rounded-xl px-4 pr-10 text-[#464646] focus:outline-none focus:ring-2 focus:ring-blue-500/20'

  const labelClass =
    'font-medium text-base text-[#343334] w-[140px] flex items-center'

  return (
    <div className="p-6 md:p-10 space-y-8">

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-semibold text-[#343334]">
          {kind === 'assignment' ? 'Assignment' : 'Test'}
        </h2>

        <div className="relative">
          <select
            value={kind}
            onChange={(e) =>
              setKind(e.target.value as 'assignment' | 'test')
            }
            className="bg-[#002582] text-white px-6 py-3 rounded-xl appearance-none pr-10"
          >
            <option value="assignment">Assignment 1</option>
            <option value="test">Test 1</option>
          </select>

          <IoIosArrowDown className="absolute right-3 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">

        <div className="flex items-center gap-4">
          <label className={labelClass}>
            Topic <span className="text-red-500">*</span>
          </label>
          <input name="topic" value={form.topic} onChange={handleChange} className={inputClass} />
        </div>

        <div className="flex items-center gap-4 relative">
          <label className={labelClass}>
            Batch <span className="text-red-500">*</span>
          </label>
          <select name="batch" value={form.batch} onChange={handleChange}
            className={inputClass + ' appearance-none'}>
            <option>Select Batch</option>
            <option>Batch 1</option>
            <option>Batch 2</option>
            <option>Batch 3</option>
          </select>
          <IoIosArrowDown className="absolute right-30 top-1/2 -translate-y-1/2 text-[#002582] pointer-events-none" />
        </div>

        <div className="flex items-center gap-4 relative">
          <label className={labelClass}>
            Course <span className="text-red-500">*</span>
          </label>
          <select name="course" value={form.course} onChange={handleChange}
            className={inputClass + ' appearance-none'}>
            <option>Select Course</option>
            <option>UI UX design</option>
            <option>Full Stack Development</option>
            <option>Mobile App Development</option>
          </select>
          <IoIosArrowDown className="absolute right-30 top-1/2 -translate-y-1/2 text-[#002582] pointer-events-none" />
        </div>

        <div className="flex items-center gap-4 relative">
          <label className={labelClass}>
            Teacher<span className="text-red-500">*</span>
          </label>
          <select name="teacher" value={form.teacher} onChange={handleChange}
            className={inputClass + ' appearance-none'}>
            <option>Select Teacher</option>
            <option>Ms Sahana</option>
            <option>Mr Sachin</option>
            <option>Mr Chokkesh</option>
          </select>
          <IoIosArrowDown className="absolute right-30 top-1/2 -translate-y-1/2 text-[#002582] pointer-events-none" />
        </div>

      </div>

      <div className="pt-2">
        <UploadFile
          uploadedFile={uploadedFile}
          handleFileUpload={handleFileUpload}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-7">

        <>
          <style jsx>{` input[type="date"]::-webkit-calendar-picker-indicator { opacity: 0; display: none; -webkit-appearance: none; } `}</style>

          <div className="flex items-center gap-4 relative">
            <label className={labelClass}>
              Date <span className="text-red-500">*</span>
            </label>

            <input
              ref={dateRef}
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className={`${inputClass} appearance-none`}
            />

            <FaCalendarAlt
              className="absolute right-30 top-1/2 -translate-y-1/2 text-[#002582] cursor-pointer"
              onClick={() => dateRef.current?.showPicker()}
            />
          </div>
        </>

        <div className="flex items-center gap-4">
          <label className={labelClass}>
            Duration <span className="text-red-500">*</span>
          </label>

          <div className="flex-1">
            <input
              name="durationHrs"
              value={form.durationHrs}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

      </div>

      <div className="flex justify-center gap-6 pt-8">
        <button
          onClick={() => router.back()}
          className="px-12 py-3 border-2 border-[#002582] text-[#002582] rounded-xl font-medium hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>

        <button
          onClick={() => submit('draft')}
          className="px-12 py-3 border-2 border-[#002582] text-[#002582] rounded-xl font-medium hover:bg-gray-50 transition-colors"
        >
          Draft
        </button>

        <button
          onClick={() => submit('published')}
          className="px-12 py-3 bg-[#002582] text-white rounded-xl font-medium hover:bg-[#001a5c] transition-colors"
        >
          Save
        </button>
      </div>

    </div>
  )
}
