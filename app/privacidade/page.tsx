import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ShieldCheck } from "lucide-react"
import {
  COMPANY_ADDRESS,
  COMPANY_CNPJ,
  COMPANY_LEGAL_NAME,
  CRECI_DISPLAY,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/lib/vivaz-data"

export const metadata: Metadata = {
  title: "Política de Privacidade | Porta Certa Consultoria",
  description:
    "Saiba como a Porta Certa Consultoria Imobiliária coleta, utiliza e protege os seus dados pessoais em conformidade com a LGPD (Lei nº 13.709/2018).",
  robots: "index, follow",
}

export default function PrivacidadePage() {
  const lgpdWhatsappUrl = buildWhatsAppUrl(
    "Olá Roberto! Gostaria de exercer meus direitos como titular de dados (LGPD) em relação ao cadastro no site Porta Certa Consultoria."
  )

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Bar */}
      <header className="bg-primary text-primary-foreground border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-amber-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para a página inicial
          </Link>
          <span className="text-xs font-semibold text-amber-300 tracking-wider uppercase">
            LGPD • Lei 13.709/2018
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-card rounded-3xl border border-border shadow-sm p-6 sm:p-10 md:p-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-accent" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Transparência e Proteção de Dados
              </span>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-primary leading-tight">
                Política de Privacidade
              </h1>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground mb-8 pb-6 border-b border-border">
            Última atualização: Dezembro de 2026 • {COMPANY_LEGAL_NAME} • CNPJ: {COMPANY_CNPJ} •{" "}
            {COMPANY_ADDRESS} • Corretor Roberto Elias ({CRECI_DISPLAY})
          </p>

          <div className="space-y-8 text-sm sm:text-base text-muted-foreground leading-relaxed">
            <section>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-foreground mb-2.5">
                1. Quem somos (Controlador de Dados)
              </h2>
              <p>
                Esta Política de Privacidade descreve como a{" "}
                <strong className="text-foreground">{COMPANY_LEGAL_NAME}</strong>, inscrita no{" "}
                <strong className="text-foreground">CNPJ sob nº {COMPANY_CNPJ}</strong>, sediada na{" "}
                <strong className="text-foreground">{COMPANY_ADDRESS}</strong>, por meio do corretor
                credenciado <strong className="text-foreground">Roberto Elias ({CRECI_DISPLAY})</strong>,
                coleta, utiliza, armazena e protege os dados pessoais de visitantes interessados na
                intermediação e aquisição de imóveis da{" "}
                <strong className="text-foreground">Vivaz Residencial (Grupo Cyrela)</strong> pelo
                programa <strong className="text-foreground">Minha Casa Minha Vida</strong>, em
                estrita conformidade com a Lei Geral de Proteção de Dados Pessoais (LGPD — Lei nº
                13.709/2018). Este site é operado pela Porta Certa Consultoria Imobiliária para
                divulgação e atendimento comercial dos empreendimentos Vivaz, não se tratando do
                portal institucional da construtora.
              </p>
            </section>

            <section>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-foreground mb-2.5">
                2. Quais dados coletamos
              </h2>
              <p className="mb-3">
                Coletamos apenas os dados estritamente necessários para realizar sua pré-análise
                habitacional e retornar com simulações compatíveis com o seu perfil:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-foreground">Dados de contato:</strong> nome completo,
                  telefone/WhatsApp e melhor horário para retorno.
                </li>
                <li>
                  <strong className="text-foreground">Dados de perfil imobiliário:</strong>{" "}
                  empreendimento ou região de interesse, faixa de renda familiar, disponibilidade de
                  FGTS, faixa de entrada, regime de trabalho, informação sobre ser 1º imóvel e prazo
                  estimado para compra.
                </li>
                <li>
                  <strong className="text-foreground">Dados técnicos e de navegação:</strong>{" "}
                  parâmetros de origem de campanha (UTM,{" "}
                  <code className="text-xs bg-muted px-1.5 py-0.5 rounded">fbclid</code>), página de
                  entrada e interações com o site coletados via cookies e ferramentas de mensuração.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-foreground mb-2.5">
                3. Como utilizamos seus dados
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Calcular seu enquadramento estimado no programa Minha Casa Minha Vida e enviar a
                  simulação personalizada via WhatsApp ou ligação.
                </li>
                <li>
                  Informar disponibilidade de unidades, valores promocionais e condições de entrada
                  junto à Vivaz Residencial.
                </li>
                <li>
                  Agendar visitas presenciais aos empreendimentos e decorados Vivaz de seu
                  interesse.
                </li>
                <li>
                  Mensurar o desempenho das nossas campanhas publicitárias (como Meta Ads) e
                  melhorar a experiência de navegação no site.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-foreground mb-2.5">
                4. Compartilhamento de dados
              </h2>
              <p className="mb-2.5">
                <strong className="text-foreground">
                  Nós nunca vendemos ou comercializamos seus dados pessoais.
                </strong>{" "}
                O compartilhamento ocorre exclusivamente quando necessário para viabilizar o seu
                atendimento:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Com a <strong className="text-foreground">Vivaz Residencial (Grupo Cyrela)</strong>{" "}
                  e instituições financeiras parceiras (como a{" "}
                  <strong className="text-foreground">Caixa Econômica Federal</strong>), quando
                  você solicitar simulação oficial, pré-cadastro ou análise de crédito imobiliário.
                </li>
                <li>
                  Com provedores de infraestrutura tecnológica, banco de dados, hospedagem e
                  mensuração de campanhas (como Vercel, MongoDB Atlas e Meta Platforms), sob
                  obrigações de segurança e confidencialidade.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-foreground mb-2.5">
                5. Cookies e tecnologias de rastreamento (Meta Pixel)
              </h2>
              <p>
                Utilizamos cookies e o <strong className="text-foreground">Meta Pixel</strong> para
                entender como os visitantes interagem com o simulador, medir a eficácia dos nossos
                anúncios no Instagram e Facebook e exibir ofertas mais relevantes. Você pode
                gerenciar, bloquear ou excluir cookies a qualquer momento nas configurações do seu
                navegador.
              </p>
            </section>

            <section>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-foreground mb-2.5">
                6. Armazenamento e segurança
              </h2>
              <p>
                Adotamos medidas técnicas e administrativas adequadas para proteger seus dados
                pessoais contra acessos não autorizados, perda ou alteração indevida. Os dados são
                mantidos apenas pelo período necessário para o seu atendimento imobiliário ou para o
                cumprimento de obrigações legais.
              </p>
            </section>

            <section>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-foreground mb-2.5">
                7. Seus direitos segundo a LGPD
              </h2>
              <p className="mb-2.5">
                A qualquer momento, você pode solicitar gratuitamente:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Confirmação da existência de tratamento e acesso aos seus dados cadastrados;</li>
                <li>Correção de dados incompletos, inexatos ou desatualizados;</li>
                <li>
                  Eliminação dos seus dados pessoais e interrupção imediata de contatos comerciais;
                </li>
                <li>Revogação do consentimento fornecido anteriormente.</li>
              </ul>
            </section>

            <section className="rounded-2xl bg-secondary/60 border border-border p-5 sm:p-6">
              <h2 className="text-lg font-serif font-bold text-primary mb-2">
                8. Canal de contato para privacidade (LGPD)
              </h2>
              <p className="mb-4">
                Para dúvidas sobre esta Política de Privacidade ou para solicitar acesso, alteração
                ou exclusão dos seus dados, fale diretamente conosco:
              </p>
              <ul className="space-y-1.5 text-sm">
                <li>
                  <strong className="text-foreground">Razão Social:</strong> {COMPANY_LEGAL_NAME}
                </li>
                <li>
                  <strong className="text-foreground">CNPJ:</strong> {COMPANY_CNPJ}
                </li>
                <li>
                  <strong className="text-foreground">Endereço sede:</strong> {COMPANY_ADDRESS}
                </li>
                <li>
                  <strong className="text-foreground">Corretor responsável:</strong> Roberto Elias —{" "}
                  {CRECI_DISPLAY}
                </li>
                <li>
                  <strong className="text-foreground">WhatsApp:</strong>{" "}
                  <a
                    href={lgpdWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-semibold hover:underline"
                  >
                    {WHATSAPP_DISPLAY}
                  </a>
                </li>
                <li>
                  <strong className="text-foreground">Instagram:</strong>{" "}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent font-semibold hover:underline"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                </li>
              </ul>
            </section>
          </div>

          <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar para a página inicial
            </Link>

            <Link
              href="/#simulador"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent/90 text-accent-foreground px-6 py-3 rounded-xl font-bold text-sm transition-colors"
            >
              Ir para o Simulador MCMV
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
