import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  title: "Wroom Inc. | Elite Excavation & Earth-Moving in London, Ontario",
  description:
    "Precision excavation, grading, and site transformation services in London, ON. The premier architectural earthworks partner for high-end construction.",
  keywords: [
    "excavation London Ontario",
    "grading services",
    "site preparation",
    "earthmoving",
    "Wroom Inc",
    "construction site transformation",
  ],
  authors: [{ name: "Wroom Inc." }],
  openGraph: {
    title: "Wroom Inc. | Elite Excavation & Earth-Moving",
    description: "The premier partner for excavation and site transformation in London, Ontario.",
    type: "website",
    locale: "en_CA",
    siteName: "Wroom Inc.",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
