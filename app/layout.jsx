import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'Gemini Clone - Kuvaka Tech',
  description: 'Gemini style chat frontend - starter'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
  {/* <body className="bg-green-50 text-green-900 dark:bg-green-900 dark:text-green-100"> */}
  <body className="bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-black">
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  )
}