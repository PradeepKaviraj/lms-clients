import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Assignment } from '@/components/assessment/types'

type AssessmentState = {
  byCollege: Record<string, Assignment[]>
  importFile: File | null   
}

const initialState: AssessmentState = {
  byCollege: {},
  importFile: null
}

const assessmentSlice = createSlice({
  name: 'assessment',
  initialState,
  reducers: {

    addAssignment(state, action: PayloadAction<Assignment>) {
      const { collegeId } = action.payload

      if (!state.byCollege[collegeId]) {
        state.byCollege[collegeId] = []
      }

      state.byCollege[collegeId].push(action.payload)
    },

    setImportFile(state, action: PayloadAction<File | null>) {
      state.importFile = action.payload
    }

  },
})

export const { addAssignment, setImportFile } = assessmentSlice.actions
export default assessmentSlice.reducer
