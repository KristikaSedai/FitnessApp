import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'
import { DashboardPage } from './pages/DashboardPage'
import { FoodPage } from './pages/FoodPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OnboardingPage } from './pages/OnboardingPage'
import { ProgressPage } from './pages/ProgressPage'
import { RecipeDetailPage } from './pages/RecipeDetailPage'
import { RecipesPage } from './pages/RecipesPage'
import { RegisterPage } from './pages/RegisterPage'
import { WorkoutsPage } from './pages/WorkoutsPage'

function PublicOnlyRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()
  // Snapshot auth state at mount rather than reacting live: this guard exists
  // to bounce an already-logged-in visitor away from /login /register, not to
  // race the explicit post-auth `navigate()` calls in those pages (which flip
  // `isAuthenticated` and then immediately navigate themselves — reacting to
  // that same state change here would non-deterministically send new
  // registrants to "/" instead of "/onboarding").
  const wasAuthenticatedOnMount = useRef(isAuthenticated).current
  if (wasAuthenticatedOnMount) {
    return <Navigate to="/" replace />
  }
  return <>{children}</>
}

function AppLayout({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute>
      <Layout>{children}</Layout>
    </ProtectedRoute>
  )
}

export default function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicOnlyRoute>
            <RegisterPage />
          </PublicOnlyRoute>
        }
      />
      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            <OnboardingPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/"
        element={
          <AppLayout>
            <DashboardPage />
          </AppLayout>
        }
      />
      <Route
        path="/food"
        element={
          <AppLayout>
            <FoodPage />
          </AppLayout>
        }
      />
      <Route
        path="/workouts"
        element={
          <AppLayout>
            <WorkoutsPage />
          </AppLayout>
        }
      />
      <Route
        path="/recipes"
        element={
          <AppLayout>
            <RecipesPage />
          </AppLayout>
        }
      />
      <Route
        path="/recipes/:id"
        element={
          <AppLayout>
            <RecipeDetailPage />
          </AppLayout>
        }
      />
      <Route
        path="/progress"
        element={
          <AppLayout>
            <ProgressPage />
          </AppLayout>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
