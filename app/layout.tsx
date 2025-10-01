import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'
import { AuthProvider } from '@/providers/auth'
import { Toaster } from 'sonner'

export const metadata: Metadata = {
  title: 'Business plan',
  description: 'Business plan writer',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">

      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>

        <AuthProvider>
          <Toaster />
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
