'use client'

import { NavBar } from '@/components/nav-bar'
import { LandingPage } from '@/components/landing-page'
import { Dashboard } from '@/components/dashboard'
import { Marketplace } from '@/components/marketplace'
import { UploadWizard } from '@/components/upload-wizard'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { authClient } from '@/lib/auth-client'

export default function Home() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentTab, setCurrentTab] = useState('dashboard')
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<{ name: string; email: string; role?: string } | null>(null)

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // First check localStorage for mock user
        const savedUser = localStorage.getItem('invex_user')
        if (savedUser) {
          const parsedUser = JSON.parse(savedUser)
          setUser(parsedUser)
          setIsLoggedIn(true)
          setCurrentTab('dashboard')
        } else {
          // Then try Better Auth session
          const session = await authClient.getSession()
          if (session?.user) {
            const userData = {
              name: session.user.name || session.user.email?.split('@')[0] || 'User',
              email: session.user.email || '',
              role: 'sme',
            }
            setUser(userData)
            setIsLoggedIn(true)
            setCurrentTab('dashboard')
          } else {
            setIsLoggedIn(false)
          }
        }
      } catch (error) {
        setIsLoggedIn(false)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  const handleLoginSuccess = (newUser: any) => {
    // Save to localStorage for demo purposes
    localStorage.setItem('invex_user', JSON.stringify(newUser))
    setUser(newUser)
    setIsLoggedIn(true)
    setCurrentTab('dashboard')
  }

  const handleLogout = () => {
    localStorage.removeItem('invex_user')
    setUser(null)
    setIsLoggedIn(false)
    setCurrentTab('dashboard')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 bg-[#00c896] rounded-lg flex items-center justify-center mx-auto mb-4">
            <span className="font-display font-bold text-[#0a0f1e] text-xl">I</span>
          </div>
          <p className="text-[#8a9bb5]">Loading Invex...</p>
        </div>
      </div>
    )
  }

  // Show landing page if not logged in
  if (!isLoggedIn) {
    return (
      <>
        <NavBar
          isLoggedIn={false}
          onLoginSuccess={handleLoginSuccess}
        />
        <LandingPage />
      </>
    )
  }

  // Show app dashboard if logged in
  return (
    <>
      <NavBar
        isLoggedIn={true}
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        user={user}
        onLogout={handleLogout}
        onLoginSuccess={handleLoginSuccess}
      />

      <div className="fade-in">
        {currentTab === 'dashboard' && <Dashboard />}
        {currentTab === 'my-invoices' && <Dashboard />}
        {currentTab === 'marketplace' && <Marketplace />}
        {currentTab === 'upload' && <UploadWizard />}
        {currentTab === 'wallet' && (
          <div className="min-h-screen bg-[#0a0f1e] py-8">
            <div className="max-w-7xl mx-auto px-4">
              <h1 className="font-display text-4xl font-bold text-[#f0f4ff] mb-8">Wallet</h1>
              <div className="bg-[#111827] border border-[#1e2d45] rounded-lg p-12 text-center">
                <p className="text-[#8a9bb5]">Wallet management coming soon</p>
              </div>
            </div>
          </div>
        )}
        {currentTab === 'settings' && (
          <div className="min-h-screen bg-[#0a0f1e] py-8">
            <div className="max-w-7xl mx-auto px-4">
              <h1 className="font-display text-4xl font-bold text-[#f0f4ff] mb-8">Settings</h1>
              <div className="bg-[#111827] border border-[#1e2d45] rounded-lg p-12 text-center">
                <p className="text-[#8a9bb5]">Settings coming soon</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
