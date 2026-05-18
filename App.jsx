import { useState, useEffect, useRef } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './src/pages/Home'
import Features from './src/pages/Features'
import Pricing from './src/pages/Pricing'
import Demo from './src/pages/Demo'
import FreeTrial from './src/pages/FreeTrial'
import UpcomingTools from './src/pages/UpcomingTools'
import SupportPages from './src/pages/SupportPages'
import CompanyPages from './src/pages/CompanyPages'
import LegalPages from './src/pages/LegalPages'
import GroceryStudio from './src/pages/GroceryStudio'
import Account from './src/pages/Account'
import Profile from './src/pages/Profile'
import SplashScreen from './src/components/SplashScreen'
import { AuthProvider } from './src/context/AuthContext'
import { ThemeProvider } from './src/context/ThemeContext'
import './App.css'

function AppContent() {
  const [showSplash, setShowSplash] = useState(false)
  const splashShownRef = useRef(false)

  useEffect(() => {
    if (!splashShownRef.current) {
      splashShownRef.current = true
      setShowSplash(true)
      
      const timer = setTimeout(() => {
        setShowSplash(false)
      }, 2800)

      return () => clearTimeout(timer)
    }
  }, [])

  return (
    <>
      {showSplash && <SplashScreen />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/upcoming-tools" element={<UpcomingTools />} />
        <Route path="/upcoming-tools/grocery-studio" element={<GroceryStudio />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/trial" element={<FreeTrial />} />
        <Route path="/support/:page" element={<SupportPages />} />
        <Route path="/company/:page" element={<CompanyPages />} />
        <Route path="/legal/:page" element={<LegalPages />} />
        <Route path="/account" element={<Account />} />
        <Route path="/account/profile" element={<Profile />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <div className="app">
          <AppContent />
        </div>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
