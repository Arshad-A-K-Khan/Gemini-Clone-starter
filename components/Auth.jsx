'use client'
import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import toast from 'react-hot-toast'
import { useAuthStore } from '../store/useAuthStore'

const schema = z.object({
  country: z.string().min(1),
  phone: z.string().min(4)
})

export default function Auth() {
  const [countries, setCountries] = useState([])
  const [otpSent, setOtpSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [otp, setOtp] = useState('')
  const login = useAuthStore((s) => s.login)

  const { register, handleSubmit } = useForm({
    resolver: zodResolver(schema)
  })

  useEffect(() => {
    // fetch country codes - if blocked, fallback to small list
    fetch('https://restcountries.com/v3.1/all')
      .then(r => r.json())
      .then(data => {
        const mapped = data.map(c => ({
          name: c.name.common,
          code: (c.idd?.root || '') + (c.idd?.suffixes?.[0] || ''),
        })).filter(Boolean).slice(0, 80)
        setCountries(mapped)
      })
      .catch(() => {
        setCountries([
          { name: 'India', code: '+91' },
          { name: 'United States', code: '+1' }
        ])
      })
  }, [])

  const onSubmit = (values) => {
    setLoading(true)
    setTimeout(() => {
      setOtpSent(true)
      setLoading(false)
      toast.success('OTP sent (simulated)')
      // create fake otp for validation
      setOtp('1234')
    }, 1200)
  }

  const verifyOtp = (e) => {
    e.preventDefault()
    if (otp === '1234') {
      toast.success('Verified (simulated)')
      login()
    } else {
      toast.error('Invalid OTP')
    }
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      {!otpSent ? (
        <form onSubmit={handleSubmit(onSubmit)}>
          <label className="block mb-2 text-black">Country</label>
          <select {...register('country')} className="w-full p-2 border rounded mb-3 text-black">
            <option value="">Select country</option>
            {countries.map((c, i) => <option key={i} value={c.code}>{c.name} ({c.code})</option>)}
          </select>

          <label className="block mb-2 text-black">Phone</label>
          <input {...register('phone')} className="w-full p-2 border rounded mb-3 text-black" placeholder="Enter phone number" />

          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded" disabled={loading}>
            {loading ? 'Sending...' : 'Send OTP'}
          </button>
        </form>
      ) : (
        <form onSubmit={verifyOtp}>
          <label className="block mb-2 text-black">Enter OTP (use 1234)</label>
          <input value={otp} onChange={(e) => setOtp(e.target.value)} className="w-full p-2 border rounded mb-3 text-black" />
          <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">Verify</button>
        </form>
      )}
    </div>
  )
}