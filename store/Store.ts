import { configureStore } from '@reduxjs/toolkit'
import collegeReducer from './CollegeSlice'
import assessmentReducer from './AssessmentSlice'

export const store = configureStore({
  reducer: {
    college: collegeReducer,
    assessment: assessmentReducer, // ✅ ADD THIS
  },
  devTools: process.env.NODE_ENV !== 'production',
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
