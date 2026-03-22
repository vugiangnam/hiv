import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Chuyên viên tư vấn HIV - Dịch vụ Phòng ngừa, Xét nghiệm & Chăm sóc',
  description: 'Trung tâm hướng dẫn HIV hàng đầu cung cấp các dịch vụ toàn diện: xét nghiệm HIV, giáo dục phòng ngừa, tư vấn tâm lý, điều trị và hỗ trợ cộng đồng.',
  keywords: 'HIV, phòng ngừa HIV, xét nghiệm HIV, tư vấn HIV, PrEP, giáo dục sức khỏe',
  generator: 'v0.app',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
