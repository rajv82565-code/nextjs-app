import './globals.css'

export const metadata = {
  title: 'Yama',
  description: 'Project Yama',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
