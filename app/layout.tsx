import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Codebolt - Build. Secure. Dominate.',
  description: 'Codebolt is a hyper-nimble, fully-embedded development and security wing that challenges enterprises to build, secure and innovate at the speed and tenacity of a startup.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-black text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}

