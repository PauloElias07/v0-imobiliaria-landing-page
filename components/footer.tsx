"use client"

import Link from "next/link"
import { MapPin, Phone } from "lucide-react"
import {
  COMPANY_ADDRESS,
  COMPANY_CNPJ,
  COMPANY_LEGAL_NAME,
  CRECI_DISPLAY,
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/lib/vivaz-data"

export function Footer() {
  const waHref = buildWhatsAppUrl(
    "Olá Roberto (Beto)! Vim pelo site Porta Certa Consultoria e quero saber sobre as promoções de fim de ano Vivaz e a entrada facilitada a partir de R$ 500."
  )

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-serif font-bold mb-3">
              Porta Certa Consultoria • Roberto Elias
            </h3>

            <p className="text-primary-foreground/75 text-sm sm:text-base mb-6 max-w-md leading-relaxed">
              Atendimento especializado em apartamentos Vivaz Residencial pelo programa Minha Casa
              Minha Vida nas zonas Sul, Leste, Norte e Oeste de São Paulo, com todo o processo
              realizado diretamente junto à Vivaz e à Caixa.
            </p>

            <div className="flex gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
                aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 1.8h8.5a3.95 3.95 0 013.95 3.95v8.5a3.95 3.95 0 01-3.95 3.95h-8.5a3.95 3.95 0 01-3.95-3.95v-8.5A3.95 3.95 0 017.75 3.8zm8.95 1.35a.75.75 0 100 1.5.75.75 0 000-1.5zM12 6.5A5.5 5.5 0 106.5 12 5.5 5.5 0 0012 6.5zm0 1.8A3.7 3.7 0 118.3 12 3.7 3.7 0 0112 8.3z" />
                </svg>
              </a>

              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-white">Contato</h4>
            <ul className="space-y-3.5 text-sm text-primary-foreground/75">
              <li>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-amber-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>{WHATSAPP_DISPLAY} (WhatsApp • Beto)</span>
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-amber-300 transition-colors"
                >
                  <svg className="w-4 h-4 text-amber-300 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 1.8h8.5a3.95 3.95 0 013.95 3.95v8.5a3.95 3.95 0 01-3.95 3.95h-8.5a3.95 3.95 0 01-3.95-3.95v-8.5A3.95 3.95 0 017.75 3.8zm8.95 1.35a.75.75 0 100 1.5.75.75 0 000-1.5zM12 6.5A5.5 5.5 0 106.5 12 5.5 5.5 0 0012 6.5zm0 1.8A3.7 3.7 0 118.3 12 3.7 3.7 0 0112 8.3z" />
                  </svg>
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <span>{COMPANY_ADDRESS}</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-white">Navegação</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/75">
              <li>
                <Link href="#promocoes" className="hover:text-amber-300 transition-colors">
                  Feirão de Fim de Ano
                </Link>
              </li>
              <li>
                <Link href="#imoveis" className="hover:text-amber-300 transition-colors">
                  Empreendimentos Vivaz
                </Link>
              </li>
              <li>
                <Link href="#simulador" className="hover:text-amber-300 transition-colors">
                  Simulador MCMV
                </Link>
              </li>
              <li>
                <Link href="#regioes" className="hover:text-amber-300 transition-colors">
                  Regiões de SP
                </Link>
              </li>
              <li>
                <Link href="#sobre" className="hover:text-amber-300 transition-colors">
                  Sobre Roberto Elias
                </Link>
              </li>
              <li>
                <Link href="#duvidas" className="hover:text-amber-300 transition-colors">
                  Dúvidas Frequentes
                </Link>
              </li>
              <li>
                <Link href="/privacidade" className="hover:text-amber-300 transition-colors">
                  Política de Privacidade
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom (espaço à direita evita colisão com botão flutuante) */}
        <div className="border-t border-white/10 mt-12 pt-7 flex flex-col lg:flex-row items-center justify-between gap-3 lg:pr-44">
          <div className="text-primary-foreground/65 text-xs text-center lg:text-left space-y-1">
            <p>
              © 2026 {COMPANY_LEGAL_NAME} • CNPJ: {COMPANY_CNPJ}
            </p>
            <p className="text-primary-foreground/55">
              {COMPANY_ADDRESS} • Intermediação de imóveis Vivaz Residencial ({CRECI_DISPLAY}).
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs sm:text-sm text-primary-foreground/65 font-medium shrink-0">
            <Link
              href="/privacidade"
              className="hover:text-amber-300 underline underline-offset-2 transition-colors"
            >
              Política de Privacidade
            </Link>
            <span>•</span>
            <span>{CRECI_DISPLAY}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
