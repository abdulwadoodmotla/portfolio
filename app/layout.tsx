import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Abdul Wadood | Data Analyst & AI Engineer',
  description: 'Experienced Data Analyst and AI Engineer specializing in machine learning, cloud analytics, and enterprise solutions. MSc Advanced Computer Science graduate with real-world experience at Mencap, Scottish Power, and JPMorgan Chase.',
  keywords: 'Data Analyst, AI Engineer, Machine Learning, Python, Azure, Power BI, SQL, Data Science, Cloud Analytics',
  authors: [{ name: 'Abdul Wadood' }],
  openGraph: {
    title: 'Abdul Wadood | Data Analyst & AI Engineer',
    description: 'Experienced Data Analyst and AI Engineer with enterprise experience in machine learning and cloud analytics',
    type: 'website',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
