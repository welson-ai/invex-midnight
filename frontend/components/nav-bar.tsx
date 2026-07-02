'use client'

import { Menu, X, LogOut } from 'lucide-react'
import { useState } from 'react'
import { AuthModals } from './auth-modals'
import { Toast } from './toast'

interface NavBarProps {
  onTabChange?: (tab: string) => void
  currentTab?: string
  isLoggedIn?: boolean
  user?: { name: string; email: string; role?: string } | null
  onLogout?: () => void
  onLoginSuccess?: (user: any) => void
}

export function NavBar({
  onTabChange,
  currentTab = 'home',
  isLoggedIn,
  user,
  onLogout,
  onLoginSuccess,
}: NavBarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(
    null
  )

  const handleAuthSubmit = async (formData: any) => {
    // Simulate auth submission
    try {
      // In a real app, this would call Better Auth APIs
      const newUser = {
        name: formData.fullName || formData.email.split('@')[0],
        email: formData.email,
        role: formData.role || 'sme',
      }
      
      // Simulate success
      await new Promise((resolve) => setTimeout(resolve, 500))
      
      setToast({
        message: `Welcome to Invex, ${newUser.name}!`,
        type: 'success',
      })
      
      setAuthModalOpen(false)
      onLoginSuccess?.(newUser)
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : 'Authentication failed',
        type: 'error',
      })
      throw error
    }
  }

  const handleLogout = () => {
    setToast({
      message: 'Logged out successfully',
      type: 'success',
    })
    onLogout?.()
  }

  const tabs = isLoggedIn
    ? ['Dashboard', 'My Invoices', 'Marketplace', 'Wallet', 'Settings']
    : []
  
  const userInitials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
    : 'U'

  return (
    <nav className="bg-[#0a0f1e] border-b border-[#1e2d45] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#00c896] rounded-lg flex items-center justify-center">
              <span className="font-display font-bold text-[#0a0f1e]">I</span>
            </div>
            <span className="font-display font-bold text-lg text-[#f0f4ff]">Invex</span>
          </div>

          {/* Desktop Nav - Center Links (for non-logged in users) */}
          {!isLoggedIn && (
            <div className="hidden md:flex items-center space-x-6">
              <a href="#home" className="text-[#f0f4ff] hover:text-[#00c896] text-sm font-medium transition-colors">
                Home
              </a>
              <a href="#about" className="text-[#f0f4ff] hover:text-[#00c896] text-sm font-medium transition-colors">
                About
              </a>
              <a href="#features" className="text-[#f0f4ff] hover:text-[#00c896] text-sm font-medium transition-colors">
                Features
              </a>
            </div>
          )}

          {/* Desktop Nav - App Tabs (for logged in users) */}
          {isLoggedIn && tabs.length > 0 && (
            <div className="hidden md:flex items-center space-x-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => onTabChange?.(tab.toLowerCase().replace(' ', '-'))}
                  className={`px-4 py-2 rounded text-sm font-medium transition-colors ${
                    currentTab === tab.toLowerCase().replace(' ', '-')
                      ? 'text-[#00c896] bg-[#00c896]/10'
                      : 'text-[#8a9bb5] hover:text-[#f0f4ff]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {isLoggedIn && user ? (
              <div className="hidden md:flex items-center space-x-3">
                <button className="relative p-2 text-[#8a9bb5] hover:text-[#f0f4ff] transition-colors">
                  <span className="text-xl">🔔</span>
                </button>
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-400 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{userInitials}</span>
                  </div>
                  <div className="hidden lg:block">
                    <p className="text-sm font-medium text-[#f0f4ff]">{user.name}</p>
                    <p className="text-xs text-[#8a9bb5]">{user.role === 'investor' ? 'Investor' : 'SME'}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 text-[#8a9bb5] hover:text-[#ff5c5c] transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="hidden md:flex items-center space-x-3">
                <button
                  onClick={() => {
                    setAuthMode('login')
                    setAuthModalOpen(true)
                  }}
                  className="px-6 py-2.5 text-[#f0f4ff] hover:text-[#00c896] border border-[#00c896]/30 hover:border-[#00c896] rounded-full transition-all text-sm font-medium hover:bg-[#00c896]/5"
                >
                  Log In
                </button>
                <button
                  onClick={() => {
                    setAuthMode('signup')
                    setAuthModalOpen(true)
                  }}
                  className="px-6 py-2.5 bg-[#00c896] text-[#0a0f1e] rounded-full font-semibold hover:bg-[#00d9a8] transition-all text-sm hover:shadow-lg hover:shadow-[#00c896]/30 hover:scale-105"
                >
                  Sign Up
                </button>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-[#8a9bb5]"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && isLoggedIn && tabs.length > 0 && (
          <div className="md:hidden border-t border-[#1e2d45] py-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  onTabChange?.(tab.toLowerCase().replace(' ', '-'))
                  setIsOpen(false)
                }}
                className="block w-full text-left px-4 py-2 text-sm text-[#8a9bb5] hover:text-[#f0f4ff] hover:bg-[#111827]"
              >
                {tab}
              </button>
            ))}
            {user && (
              <button
                onClick={() => {
                  handleLogout()
                  setIsOpen(false)
                }}
                className="block w-full text-left px-4 py-2 text-sm text-[#ff5c5c] hover:bg-[#111827] flex items-center gap-2"
              >
                <LogOut size={16} /> Log Out
              </button>
            )}
          </div>
        )}
      </div>

      {/* Auth Modal */}
      <AuthModals
        isOpen={authModalOpen}
        mode={authMode}
        onClose={() => setAuthModalOpen(false)}
        onSwitchMode={(mode) => setAuthMode(mode)}
        onSubmit={handleAuthSubmit}
      />

      {/* Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </nav>
  )
}
