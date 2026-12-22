import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import { MetaPixel } from '@/components/meta-pixel'
import './globals.css'

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Porta Certa Consultoria | Feirão Vivaz SP • Entrada a partir de R$ 500',
  description:
    'Comece 2027 com a chave do seu apartamento Vivaz em São Paulo! Feirão Ano Novo, Casa Nova com entrada a partir de R$ 500, descontos de até R$ 80 mil, FGTS e Minha Casa Minha Vida com Roberto Elias (@robertoelias_corretor).',
  keywords: [
    'Vivaz Residencial',
    'Entrada 500 reais Vivaz',
    'Feirão Vivaz Ano Novo Casa Nova',
    'Minha Casa Minha Vida São Paulo',
    'Vivaz Origens da Mooca',
    'Vivaz Estação Santo Amaro',
    'Vivaz Mooca',
    'Vivaz Freguesia do Ó',
    'Vivaz Parque Barra Funda',
    'Porta Certa Consultoria',
    'Roberto Elias corretor',
    'robertoelias_corretor',
  ],
  authors: [{ name: 'Roberto Elias (Beto) - Porta Certa Consultoria' }],
  openGraph: {
    title: 'Feirão Vivaz Ano Novo, Casa Nova | Entrada a partir de R$ 500 em SP',
    description:
      'Apartamentos Vivaz em São Paulo a partir de R$ 199.900*, entrada facilitada de R$ 500 + FGTS e descontos de até R$ 80 mil pelo Minha Casa Minha Vida. Simule grátis com Roberto Elias.',
    type: 'website',
    locale: 'pt_BR',
  },
  robots: 'index, follow',
}

export const viewport: Viewport = {
  themeColor: '#1a2744',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased overflow-x-clip">
        <MetaPixel />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
