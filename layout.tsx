import './globals.css'
import type { Metadata, Viewport } from 'next'
export const metadata: Metadata = {
  title: 'Nexora — Business, in better flow',
  description: 'A calmer workspace for sales, products, inventory and everyday business operations.',
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/manifest.webmanifest`,
  appleWebApp: { capable: true, statusBarStyle: 'default', title: 'Nexora' },
}
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#176b50',
}
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
