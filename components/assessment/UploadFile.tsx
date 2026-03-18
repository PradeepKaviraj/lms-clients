import React, { useState } from 'react'
import { HiOutlineDocumentText, HiOutlineUpload } from 'react-icons/hi'

interface UploadFileProps {
  uploadedFile: File | null
  handleFileUpload: (file: File) => void
}

const UploadFile = ({ uploadedFile, handleFileUpload }: UploadFileProps) => {

  const [dragActive, setDragActive] = useState(false)

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragActive(false)

    if (e.dataTransfer.files?.[0]) {
      handleFileUpload(e.dataTransfer.files[0])
    }
  }

  return (
    <div className="space-y-2">

      <label className="font-medium text-lg text-[#343334]">Upload *</label>

      <div className="border border-[#E5E5E5] rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">

        <button
          type="button"
          className="flex items-center gap-3 px-8 py-4 border-2 border-dashed border-[#9F9F9F] rounded-xl"
        >
          <HiOutlineDocumentText className="text-2xl" />
          Add Questions Manually
        </button>

        <span className="text-[#9F9F9F]">OR</span>

        <div
          onDragOver={(e) => { e.preventDefault(); setDragActive(true) }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center px-12 py-8 border-2 border-dashed rounded-xl cursor-pointer min-w-70
          ${dragActive ? 'border-blue-600 bg-blue-50' : 'border-[#9F9F9F]'}`}
        >
          <HiOutlineUpload className="text-3xl mb-2" />

          <label className="cursor-pointer">
            {uploadedFile ? uploadedFile.name : 'Upload file'}

            <input
              type="file"
              hidden
              accept=".xlsx,.xls,.csv,.doc,.docx"
              onChange={(e) => {
                if (e.target.files?.[0]) {
                  handleFileUpload(e.target.files[0])
                }
              }}
            />
          </label>

          <span className="text-xs text-[#9F9F9F] mt-2">
            Drag & drop or click to upload
          </span>
        </div>

      </div>
    </div>
  )
}

export default UploadFile
