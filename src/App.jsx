import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'

const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'))
const InsightsPage = lazy(() => import('./pages/InsightsPage.jsx'))
const JournalPage = lazy(() => import('./pages/JournalPage.jsx'))

function App() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-transparent text-slate-500">
          Loading MindTrack...
        </div>
      }
    >
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default App
