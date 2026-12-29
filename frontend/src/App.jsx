import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './lib/auth'
import AuthModal from './components/AuthModal'
import HomePage from './pages/HomePage'
import AuthPage from './pages/AuthPage'
import OnboardPage from './pages/OnboardPage'
import SubmittedPage from './pages/SubmittedPage'
import SearchPage from './pages/SearchPage'
import ListingPage from './pages/ListingPage'
import ProviderDashboard from './pages/ProviderDashboard'
import BookingPage from './pages/BookingPage'
import HowItWorksPage from './pages/HowItWorksPage'
import MyBookingsPage from './pages/MyBookingsPage'
import AdminPage from './pages/AdminPage'

function App() {
  return (
    <AuthProvider>
      <AuthModal />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/onboard" element={<OnboardPage />} />
      <Route path="/submitted" element={<SubmittedPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/listing/:id" element={<ListingPage />} />
      <Route path="/dashboard" element={<ProviderDashboard />} />
      <Route path="/booking/:id" element={<BookingPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/my-bookings" element={<MyBookingsPage />} />
      <Route path="/admin" element={<AdminPage />} />
    </Routes>
    </AuthProvider>
  )
}

export default App