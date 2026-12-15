import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '@/app/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'KitchenBD - Premium Kitchen Accessories',
  description: 'KitchenBD - Premium kitchen essentials and accessories for Bangladeshi homes. Shop cookware, utensils, appliances and more with cash on delivery nationwide.',
  openGraph: {
    title: 'KitchenBD - Premium Kitchen Accessories',
    description: 'KitchenBD - Premium kitchen essentials and accessories for Bangladeshi homes.',
    images: ['https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=85'],
    siteName: 'KitchenBD',
    locale: 'bn_BD',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}