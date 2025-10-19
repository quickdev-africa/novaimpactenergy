import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/layout/Navigation'

export const metadata: Metadata = {
  title: 'NovaImpact Energy - Premium Solar Inverter Systems',
  description: 'Configure your perfect solar inverter system with our Apple-style product configurator. Premium hybrid inverters, battery storage, and complete solar solutions.',
  keywords: 'solar inverter, hybrid inverter, battery storage, solar energy, Nigeria, renewable energy',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navigation />
        {children}
      </body>
    </html>
  )
}