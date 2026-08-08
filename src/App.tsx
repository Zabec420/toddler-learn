import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DisclaimerModal } from './components/DisclaimerModal'
import { Layout } from './components/Layout'
import { ActivityPage } from './pages/ActivityPage'
import { HomePage } from './pages/HomePage'
import { LibraryPage } from './pages/LibraryPage'
import { OnboardingPage } from './pages/OnboardingPage'
import { ProgressPage } from './pages/ProgressPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { SettingsPage } from './pages/SettingsPage'
import { WeekPage } from './pages/WeekPage'
import { ProgressProvider, useProgress } from './store/ProgressContext'

function AppRoutes() {
  const { state } = useProgress()

  if (!state.onboardingDone) {
    return <OnboardingPage />
  }

  return (
    <>
      <DisclaimerModal />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="week" element={<WeekPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="library" element={<LibraryPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="activity/:dayId" element={<ActivityPage />} />
          <Route path="activity/:dayId/:blockId" element={<ActivityPage />} />
          <Route path="project/:projectId" element={<ProjectDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ProgressProvider>
  )
}
