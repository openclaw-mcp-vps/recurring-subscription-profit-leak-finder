import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Subscription Profit Leak Finder — Stop Losing Revenue',
  description: 'Find hidden costs eating your subscription business profits. Analyze failed payments, churn patterns, and cost leaks in minutes.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fdc13d74-502e-409a-9c4c-320153f7349d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
