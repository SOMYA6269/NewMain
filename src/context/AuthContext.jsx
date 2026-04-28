import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('dragdrop_user')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (e) {
        localStorage.removeItem('dragdrop_user')
      }
    }
    setIsLoading(false)
  }, [])

  const login = (email, password) => {
    // Simulated login - in production, this would call an API
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          const userData = {
            id: 'usr_' + Date.now(),
            email,
            name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
            avatar: null,
            phone: '',
            company: '',
            plan: 'free',
            createdAt: new Date().toISOString(),
          }
          setUser(userData)
          localStorage.setItem('dragdrop_user', JSON.stringify(userData))
          resolve(userData)
        } else {
          reject(new Error('Invalid credentials'))
        }
      }, 800)
    })
  }

  const signup = (email, password, name) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password && name) {
          const userData = {
            id: 'usr_' + Date.now(),
            email,
            name,
            avatar: null,
            phone: '',
            company: '',
            plan: 'free',
            createdAt: new Date().toISOString(),
          }
          setUser(userData)
          localStorage.setItem('dragdrop_user', JSON.stringify(userData))
          resolve(userData)
        } else {
          reject(new Error('All fields are required'))
        }
      }, 800)
    })
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('dragdrop_user')
    localStorage.removeItem('dragdrop_orders')
  }

  const updateProfile = (updates) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const updatedUser = { ...user, ...updates }
        setUser(updatedUser)
        localStorage.setItem('dragdrop_user', JSON.stringify(updatedUser))
        resolve(updatedUser)
      }, 500)
    })
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
