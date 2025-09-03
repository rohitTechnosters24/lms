import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Box } from '@mui/material'
import { useSelector } from 'react-redux'
import { SnackbarProvider } from 'notistack'
import { LanguageProvider } from './contexts/LanguageContext'
import { AlertProvider } from './providers/AlertProvider'

import Layout from './components/Layout/Layout'
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import BossDashboard from './pages/Boss/Dashboard'
import BossUsers from './pages/Boss/Users'
import BossCourses from './pages/Boss/Courses'
import BossBatches from './pages/Boss/Batches'
import BossTests from './pages/Boss/Tests'
import BossReports from './pages/Boss/Reports'
import BossProfile from './pages/Boss/Profile'
import BossSettings from './pages/Boss/Settings'
import BossSubjects from './pages/Boss/Subjects'
import TrainerDashboard from './pages/Trainer/Dashboard'
import TrainerBatches from './pages/Trainer/Batches'
import TrainerSchedule from './pages/Trainer/Schedule'
import TrainerTasks from './pages/Trainer/Tasks'
import TrainerTests from './pages/Trainer/Tests'
import TrainerDoubtSessions from './pages/Trainer/DoubtSessions'
import TrainerProfile from './pages/Trainer/Profile'
import TrainerSettings from './pages/Trainer/Settings'
import StudentDashboard from './pages/Student/Dashboard'
import StudentBatches from './pages/Student/Batches'
import StudentSchedule from './pages/Student/Schedule'
import StudentTasks from './pages/Student/Tasks'
import StudentTests from './pages/Student/Tests'
import StudentDoubtSessions from './pages/Student/DoubtSessions'
import StudentProfile from './pages/Student/Profile'
import StudentSettings from './pages/Student/Settings'
import ProtectedRoute from './components/ProtectedRoute'
import { selectAuth } from './store/slices/authSlice'
import SubjectDetail from './pages/Boss/SubjectDetail'
import LectureDetail from './pages/Boss/LectureDetail'

function App() {
  const { isAuthenticated, user } = useSelector(selectAuth)

  return (
    <SnackbarProvider maxSnack={3}>
      <AlertProvider>
        <LanguageProvider>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Routes>
        {/* Public Routes */}
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/dashboard" />} />
        
        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={
              user?.role === 'admin' ? <BossDashboard /> :
              user?.role === 'trainer' ? <TrainerDashboard /> :
              user?.role === 'student' ? <StudentDashboard /> :
              <Navigate to="/login" />
            } />
            
            {/* Admin Routes */}
            <Route path="/admin/users" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <BossUsers />
              </ProtectedRoute>
            } />
            <Route path="/admin/courses" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <BossCourses />
              </ProtectedRoute>
            } />
            <Route path="/admin/batches" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <BossBatches />
              </ProtectedRoute>
            } />
            <Route path="/admin/tests" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <BossTests />
              </ProtectedRoute>
            } />
            <Route path="/admin/reports" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <BossReports />
              </ProtectedRoute>
            } />
            <Route path="/admin/subjects" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <BossSubjects />
              </ProtectedRoute>
            } />
            <Route path="/admin/subjects/:id" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <SubjectDetail/>
              </ProtectedRoute>
            } />
            <Route path="/admin/subjects/:id/lectures/:lectureId" element={
              <ProtectedRoute allowedRoles={['admin']}>
                <LectureDetail/>
              </ProtectedRoute>
            } />
            
            {/* Profile and Settings Routes - Available to all roles */}
            <Route path="/profile" element={
              user?.role === 'admin' ? <BossProfile /> :
              user?.role === 'trainer' ? <TrainerProfile /> :
              user?.role === 'student' ? <StudentProfile /> :
              <Navigate to="/login" />
            } />
            <Route path="/settings" element={
              user?.role === 'admin' ? <BossSettings /> :
              user?.role === 'trainer' ? <TrainerSettings /> :
              user?.role === 'student' ? <StudentSettings /> :
              <Navigate to="/login" />
            } />
            
            {/* Trainer Routes */}
            <Route path="/trainer/batches" element={
              <ProtectedRoute allowedRoles={['trainer']}>
                <TrainerBatches />
              </ProtectedRoute>
            } />
            <Route path="/trainer/schedule" element={
              <ProtectedRoute allowedRoles={['trainer']}>
                <TrainerSchedule />
              </ProtectedRoute>
            } />
            <Route path="/trainer/tasks" element={
              <ProtectedRoute allowedRoles={['trainer']}>
                <TrainerTasks />
              </ProtectedRoute>
            } />
            <Route path="/trainer/tests" element={
              <ProtectedRoute allowedRoles={['trainer']}>
                <TrainerTests />
              </ProtectedRoute>
            } />
            <Route path="/trainer/doubt-sessions" element={
              <ProtectedRoute allowedRoles={['trainer']}>
                <TrainerDoubtSessions />
              </ProtectedRoute>
            } />
            
            {/* Student Routes */}
            <Route path="/student/batches" element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentBatches />
              </ProtectedRoute>
            } />
            <Route path="/student/schedule" element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentSchedule />
              </ProtectedRoute>
            } />
            <Route path="/student/tasks" element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentTasks />
              </ProtectedRoute>
            } />
            <Route path="/student/tests" element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentTests />
              </ProtectedRoute>
            } />
            <Route path="/student/doubt-sessions" element={
              <ProtectedRoute allowedRoles={['student']}>
                <StudentDoubtSessions />
              </ProtectedRoute>
            } />
          </Route>
        </Route>
        
        {/* Default redirect */}
        <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
        <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
            </Routes>
          </Box>
        </LanguageProvider>
      </AlertProvider>
    </SnackbarProvider>
  )
}

export default App
