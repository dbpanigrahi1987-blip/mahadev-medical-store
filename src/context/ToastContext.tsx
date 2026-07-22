import React from 'react'

interface ToastContextType {
  showToast: (message: string, type: 'success' | 'error' | 'info') => void
}

const ToastContext = React.createContext<ToastContextType | undefined>(undefined)

export const useToast = () => {
  const context = React.useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    // Implementation using react-hot-toast
    console.log(`[${type.toUpperCase()}] ${message}`)
  }

  return <ToastContext.Provider value={{ showToast }}>{children}</ToastContext.Provider>
}
