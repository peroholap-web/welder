import './globals.css'

export const metadata = {
  title: 'WelderOne – Soldadura Profesional',
  description: 'Servicio profesional de soldadura. MIG, TIG, Eléctrica y Gas. Italia.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
