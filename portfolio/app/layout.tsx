import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SAAIANIRUDH S | Aspiring Software Developer & DSA Expert',
  description: 'Consistency-driven problem solver with 600+ coding challenges solved. LeetCode 1438 rating, CodeChef Diamond Streak, Strong DSA foundations.',
  keywords: ['SAAIANIRUDH', 'Software Developer', 'DSA', 'Competitive Programming', 'LeetCode', 'Chennai'],
  authors: [{ name: 'SAAIANIRUDH S' }],
  openGraph: {
    title: 'SAAIANIRUDH S | Developer Portfolio',
    description: '600+ problems solved. LeetCode rated 1438. Building real-world software.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  )
}
