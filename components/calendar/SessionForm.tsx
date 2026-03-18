'use client'

import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { addSession } from '@/store/CollegeSlice'
import SuccessModal from './SuccessModal'
import { RootState } from '@/store/Store'
import { IoIosArrowDown } from 'react-icons/io'
import { useRouter } from 'next/navigation'

export default function SessionForm() {
    const router = useRouter()
    const collegeId = useSelector((state: RootState) => state.college.collegeId)
    const [errors, setErrors] = useState<Record<string, string>>({})

    useEffect(() => {
        console.log('College changed:', collegeId)
    }, [collegeId])

    const dispatch = useDispatch()
    const [showSuccess, setShowSuccess] = useState(false)

    const [formData, setFormData] = useState({
        title: '',
        batch: '',
        course: '',
        staffName: '',
        description: '',
        date: '',
        startTime: '',
        duration: '1 hour',
        sessionMode: 'Zoom',
    })

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSave = () => {
        const newErrors: Record<string, string> = {}

        if (!formData.title) newErrors.title = 'Please select a topic.'
        if (!formData.course) newErrors.course = 'Please select a course.'
        if (!formData.batch) newErrors.batch = 'Please select a batch.'
        if (!formData.staffName) newErrors.staffName = 'Please select a teacher.'
        if (!formData.date) newErrors.date = 'Please select a date.'
        if (!formData.startTime) newErrors.startTime = 'Please select a time.'

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        setErrors({})

        dispatch(
            addSession({
                id: Date.now().toString(),
                title: formData.title,
                batch: formData.batch,
                course: formData.course,
                staffName: formData.staffName,
                description: formData.description,
                date: formData.date,
                startTime: formData.startTime,
                type: 'class',
                sessionMode: formData.sessionMode as 'Zoom' | 'Offline',
            })
        )

        setShowSuccess(true)
    }

    // Common class for all input fields to ensure consistency
    const inputClass = "w-full max-w-[470px] h-[63px] border-[1.61px] border-[#9F9F9F] rounded-xl px-4 py-3 pr-10 text-[#464646] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white appearance-none"
    const labelClass = "w-35 shrink-0 font-medium text-xl text-[#343434]" // Fixed width for labels ensures perfect alignment
    const dropdown = <IoIosArrowDown className="pointer-events-none text-2xl absolute right-32 top-1/2 -translate-y-1/2 text-[#002582]" />
    return (
        <>
            <div className="w-full mx-auto bg-white p-4  md:p-10">

                {/* HEADER */}
                <div className="mb-10">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Session Creation
                    </h1>
                    <p className="text-[#303134] text-2xl mt-1">
                        Institute – <span>{collegeId || "SSMRV"}</span>
                    </p>
                </div>

                {/* FORM GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-5 pr-15">

                    {/* LEFT COLUMN */}
                    <div className="space-y-20">

                        {/* Topic */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                            <label className={labelClass}>
                                Topic<span className="text-[#D92C2C]">*</span>
                            </label>

                            <div className="flex-1">
                                <div className="relative">
                                    <select
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        className={`${inputClass} ${errors.title ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : ''} text-lg`}
                                    >
                                        <option value="" disabled hidden>Select Topic</option>
                                        <option value="Website Creation">Website Creation</option>
                                        <option value="UI/UX Basics">UI/UX Basics</option>
                                    </select>
                                    {dropdown}
                                </div>
                                {errors.title && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.title}
                                    </p>
                                )}
                            </div>
                        </div>
                        {/* Course */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                            <label className={labelClass}>
                                Course<span className="text-[#D92C2C]">*</span>
                            </label>

                            <div className="flex-1 min-w-0">
                                {/* RELATIVE WRAPPER */}
                                <div className="relative">
                                    <select
                                        name="course"
                                        value={formData.course}
                                        onChange={handleChange}
                                        className={`${inputClass} text-lg ${errors.course
                                            ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                                            : ''
                                            }`}
                                    >
                                        <option value="" disabled hidden>Select Course</option>
                                        <option value="UI-UX Design">UI-UX Design</option>
                                        <option value="Fullstack Development">Fullstack Development</option>
                                    </select>

                                    {/* DROPDOWN ICON */}
                                    {dropdown}
                                </div>

                                {errors.course && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.course}
                                    </p>
                                )}
                            </div>
                        </div>


                        {/* Description (Textarea needs to be taller) */}
                        <div className="flex flex-col sm:flex-row  gap-2 sm:gap-4">
                            <label className={`${labelClass} mt-3`}>
                                Description
                            </label>
                            <textarea
                                name="description"
                                placeholder="Enter description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={5}
                                className={`${inputClass} text-lg min-h-52 `}

                            // className={`${inputClass} min-h-52`}
                            />
                        </div>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div className="space-y-20">

                        {/* Batch */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                            <label className={labelClass}>
                                Batch<span className="text-[#D92C2C]">*</span>
                            </label>
                            <div className="flex-1">
                                <div className="relative">
                                    <select
                                        name="batch"
                                        value={formData.batch}
                                        onChange={handleChange}
                                        className={`${inputClass} text-lg ${errors.batch ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : ''}`}
                                    >
                                        <option value="" disabled hidden>Select Batch</option>
                                        <option value="BCA 1st sem">BCA 1st sem</option>
                                        <option value="BCA 2nd sem">BCA 2nd sem</option>
                                    </select>
                                    {dropdown}
                                </div>
                                {errors.batch && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.batch}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Teacher */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                            <label className={labelClass}>
                                Teacher<span className="text-[#D92C2C]">*</span>
                            </label>
                            <div className="flex-1">
                                <div className="relative">
                                    <select
                                        name="staffName"
                                        value={formData.staffName}
                                        onChange={handleChange}
                                        className={`${inputClass} text-lg ${errors.staffName ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500' : ''}`}
                                    >
                                        <option value="" disabled hidden>Select Teacher</option>
                                        <option value="Mr.Sachin">Mr. Sachin</option>
                                        <option value="Ms.Sahana">Ms. Sahana</option>
                                    </select>
                                    {dropdown}
                                </div>
                                {errors.staffName && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.staffName}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Date & Time Row */}
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                            <label className={labelClass}>
                                Date and time<span className="text-[#D92C2C]">*</span>
                            </label>

                            <div className="flex-1 flex gap-4">

                                {/* DATE */}
                                <div className="flex flex-col">
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        className={`${inputClass} text-lg max-w-40 ${errors.date
                                            ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                                            : ''
                                            }`}
                                    />

                                    {errors.date && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.date}
                                        </p>
                                    )}
                                </div>

                                {/* TIME */}
                                <div className="flex flex-col">
                                    <input
                                        type="time"
                                        name="startTime"
                                        value={formData.startTime}
                                        onChange={handleChange}
                                        className={`${inputClass} text-lg max-w-35 ${errors.startTime
                                            ? 'border-red-500 focus:ring-red-500/20 focus:border-red-500'
                                            : ''
                                            }`}
                                    />
                                    {errors.startTime && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.startTime}
                                        </p>
                                    )}
                                </div>

                            </div>
                        </div>

                        {/* Duration & Session (Row split for mobile, inline for desktop if needed) */}
                        <div className="flex flex-col sm:flex-row gap-4 w-full">

                            {/* Set Duration */}
                            <div className="flex-1 flex flex-col sm:flex-row  sm:items-center gap-2 sm:gap-4">
                                <label className={labelClass}>
                                    Set Duration
                                </label>
                                <div className="relative w-full max-w-40">
                                    <select
                                        name="duration"
                                        value={formData.duration}
                                        onChange={handleChange}
                                        className={`${inputClass} text-lg`}
                                    >
                                        <option value="1 hour">1 hour</option>
                                        <option value="2 hours">2 hours</option>
                                    </select>
                                    <IoIosArrowDown
                                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-2xl text-[#002582]"
                                    />
                                </div>
                                <div className="relative w-full max-w-35">
                                    <select
                                        name="sessionMode"
                                        value={formData.sessionMode}
                                        onChange={handleChange}
                                        // This styling makes the dropdown look like the blue button in your design
                                        className={`${inputClass} text-lg`}
                                    >
                                        {/* I changed the display text to 'Zoom Link' to match design, but value is 'Zoom' to keep logic */}
                                        <option value="Zoom">Zoom Link</option>
                                        <option value="Offline">Offline</option>
                                    </select>
                                    <IoIosArrowDown
                                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-2xl text-[#002582]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ACTIONS */}
                <div className="flex flex-col-reverse sm:flex-row text-lg justify-center items-center gap-4 sm:gap-8 mt-16 pt-8 pr-15 border-t border-gray-50">
                    <button
                        onClick={() => router.push('/admin/calendar/sessionform')} // ✅ ADD
                        className="w-62 py-3 rounded-xl border border-gray-300 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSave}
                        className="w-62 py-3 rounded-xl bg-[#0b2b88] text-white font-medium shadow-lg shadow-blue-900/20 hover:bg-[#061d60] transition-all"
                    >
                        Save
                    </button>
                </div>
            </div>

            <SuccessModal
                open={showSuccess}
                onClose={() => setShowSuccess(false)}
            />
        </>
    )
}