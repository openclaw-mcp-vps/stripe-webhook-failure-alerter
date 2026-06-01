import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Webhook Failure Alerter — Get Notified When Payments Break',
  description: 'Monitor Stripe webhook delivery failures and get instant email/Slack alerts when payments stop processing. Built for SaaS founders and e-commerce store owners.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="90e2415a-0b97-4845-8f15-3cea00f3c6f8"></script>
      </head>
      <body style={{ backgroundColor: '#0d1117', color: '#c9d1d9', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
