import './globals.css'

export const metadata = {
  title: 'Cutting App Premium',
  description: 'Sistem Tracking Kalori & Progres Beban Peserta',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-slate-900 min-h-screen flex justify-center">
        <div className="w-full max-w-md bg-slate-950 text-slate-100 min-h-screen shadow-2xl relative border-x border-slate-800">
          {children}
        </div>
      </body>
    </html>
  )
}