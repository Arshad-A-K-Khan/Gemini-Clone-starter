'use client'
import { useEffect } from 'react'
import Auth from '../components/Auth'
import Dashboard from '../components/Dashboard'
import { useAuthStore } from '../store/useAuthStore'

export default function Home() {
  const isAuthed = useAuthStore((s) => s.isAuthed)
  return (
    <main className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Gemini Clone - Kuvaka Tech (Starter)</h1>
        {!isAuthed ? <Auth /> : <Dashboard />}
      </div>
    </main>
  )
}