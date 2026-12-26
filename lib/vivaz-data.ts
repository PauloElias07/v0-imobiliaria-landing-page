export type RegionId = "sul" | "leste" | "norte" | "oeste"

export interface VivazPlan {
  title: string
  subtitle: string
  area: string
  bedrooms: string
  enquadramento: string
  image: string
}

export interface VivazProperty {
  id: string
  slug: string
  name: string
  shortName: string
  regionId: RegionId
  regionLabel: string
  neighborhood: string
  address: string
  proximityHighlight: string
  bedrooms: string
  areaRange: string
  startingPrice: number
  startingPriceFormatted: string
  priceNote: string
  enquadramentos: string[]
  badge: string
  image: string
  highlights: string[]
  amenitiesList: string[]
  plans: VivazPlan[]
}

export interface RegionInfo {
  id: RegionId
  label: string
  neighborhood: string
  propertyId: string
  propertyName: string
  startingPriceFormatted: string
  tagline: string
  highlights: string[]
  image: string
}

export const COMPANY_LEGAL_NAME = "PORTA CERTA CONSULTORIA IMOBILIÁRIA LTDA - ME"
export const COMPANY_CNPJ = "62.194.461/0001-08"
export const COMPANY_ADDRESS = "Rua Fosca, 50 — São Paulo – SP"
export const CRECI_DISPLAY = "CRECI 289501-F"
export const WHATSAPP_NUMBER = "5511988649386"
export const WHATSAPP_DISPLAY = "(11) 98864-9386"
export const INSTAGRAM_HANDLE = "@robertoelias_corretor"
export const INSTAGRAM_URL = "https://www.instagram.com/robertoelias_corretor/"
export const FACEBOOK_URL = "https://www.facebook.com/1100494193158382"
export const STORE_NAME = "Loja Vivaz Origens da Mooca"
export const STORE_ADDRESS = "Rua da Mooca, 1921 — Mooca (estacionamento grátis)"

export interface YearEndPromoOffer {
  id: string
  badge: string
  title: string
  location: string
  specs: string
  originalPrice?: string
  promoPrice: string
  highlight: string
  tag: string
  whatsappMessage: string
}

export const YEAR_END_PROMO_OFFERS: YearEndPromoOffer[] = [
  {
    id: "ermelino-matarazzo-2",
    badge: "Oferta Feirão • 1 Dorm",
    title: "Vivaz Ermelino Matarazzo 2",
    location: "Zona Leste • Minha Casa Minha Vida",
    specs: "1 dormitório • 24 m² • Lazer completo",
    originalPrice: "De R$ 242.086",
    promoPrice: "R$ 199.900*",
    highlight: "Entrada facilitada a partir de R$ 500 + FGTS",
    tag: "Economia de +R$ 42 mil",
    whatsappMessage:
      "Olá Beto! Vi no site a oferta do Feirão Ano Novo, Casa Nova do Vivaz Ermelino Matarazzo 2 por R$ 199.900 com entrada a partir de R$ 500 e quero simular!",
  },
  {
    id: "alto-do-pari",
    badge: "Oferta Feirão • 2 Dorms",
    title: "Vivaz Alto do Pari",
    location: "Centro / Zona Leste • Minha Casa Minha Vida",
    specs: "2 dormitórios • 30,12 m² • Condomínio clube",
    originalPrice: "De R$ 259.900",
    promoPrice: "R$ 244.319*",
    highlight: "Entrada facilitada a partir de R$ 500 + FGTS",
    tag: "2 dorms em oferta",
    whatsappMessage:
      "Olá Beto! Vi no site a oferta do Feirão Ano Novo, Casa Nova do Vivaz Alto do Pari (2 dorms) por R$ 244.319 com entrada a partir de R$ 500 e quero simular!",
  },
  {
    id: "origens-da-mooca-2",
    badge: "2ª Fase • 1ª Fase 100% Vendida",
    title: "Vivaz Origens da Mooca",
    location: "Mooca • Próx. Estação Juventus-Mooca",
    specs: "1 e 2 dorms • Cadastro antecipado MCMV",
    promoPrice: "R$ 239.900*",
    highlight: "Antecipe seu cadastro e já saia com aprovação Caixa • Entrada R$ 500",
    tag: "Pré-cadastro aberto",
    whatsappMessage:
      "Olá Beto! Quero fazer o pré-cadastro na 2ª Fase do Vivaz Origens da Mooca (a partir de R$ 239.900 com entrada de R$ 500) e antecipar minha aprovação Caixa!",
  },
  {
    id: "voluntarios-da-patria",
    badge: "Pronto p/ Morar • Zona Norte",
    title: "Vivaz Prime Voluntários da Pátria",
    location: "Zona Norte • Qualidade Cyrela",
    specs: "2 e 3 dorms com suíte • Com vaga de garagem",
    promoPrice: "R$ 381.900*",
    highlight: "É entrar e morar • Até 90% financiado pela Caixa",
    tag: "Chaves na mão",
    whatsappMessage:
      "Olá Beto! Tenho interesse no Vivaz Prime Voluntários da Pátria (pronto para morar a partir de R$ 381.900, até 90% financiado) e quero saber as condições!",
  },
]

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const VIVAZ_PROPERTIES: VivazProperty[] = [
  {
    id: "vivaz-santo-amaro",
    slug: "vivaz-estacao-santo-amaro",
    name: "Vivaz Estação Santo Amaro",
    shortName: "Estação Santo Amaro",
    regionId: "sul",
    regionLabel: "Zona Sul",
    neighborhood: "Santo Amaro / Socorro",
    address: "Rua Lagrange, 311 – Socorro / Santo Amaro",
    proximityHighlight: "A poucos minutos da Estação Socorro (CPTM) e Marginal Pinheiros",
    bedrooms: "1 e 2 dorms",
    areaRange: "24 a 36 m²",
    startingPrice: 212900,
    startingPriceFormatted: "R$ 212.900",
    priceNote: "Plantas Fit, Smart c/ Varanda e Conect Max",
    enquadramentos: ["HIS-1", "HIS-2", "HMP", "R2V"],
    badge: "Menor entrada da Zona Sul",
    image: "/images/vivaz/santo-amaro/capa.webp",
    highlights: [
      "Entrada facilitada a partir de R$ 500 + FGTS",
      "Subsídio MCMV e opções com varanda",
      "Cine Rooftop e lazer clube completo",
    ],
    amenitiesList: [
      "Piscina",
      "Academia & Spinning",
      "Cine Rooftop",
      "Praça do Fogo",
      "Coworking",
      "Salão de Festas",
      "Churrasqueiras",
      "Brinquedoteca",
      "Pet Place",
      "Lavanderia",
      "Minimercado",
      "Espaço Beleza",
    ],
    plans: [
      {
        title: "Planta Fit Reta – 1 Dormitório",
        subtitle: "Ideal para 1º imóvel ou renda Faixa 1 e 2",
        area: "24 m²",
        bedrooms: "1 dormitório",
        enquadramento: "HIS-1 / HIS-2",
        image: "/images/vivaz/santo-amaro/planta-fit-reta.webp",
      },
      {
        title: "Planta Fit Shaft – 1 Dormitório",
        subtitle: "Layout inteligente com excelente aproveitamento",
        area: "24 m²",
        bedrooms: "1 dormitório",
        enquadramento: "HIS-1 / HIS-2",
        image: "/images/vivaz/santo-amaro/planta-fit-shaft.webp",
      },
      {
        title: "Planta Smart Reta – 2 Dormitórios",
        subtitle: "2 dormitórios bem distribuídos para sua família",
        area: "31 m²",
        bedrooms: "2 dormitórios",
        enquadramento: "HIS-2",
        image: "/images/vivaz/santo-amaro/planta-smart-reta.webp",
      },
      {
        title: "Planta Smart Reta com Varanda – 2 Dormitórios",
        subtitle: "Conforto e ventilação natural com varanda integrada",
        area: "32 m²",
        bedrooms: "2 dormitórios + varanda",
        enquadramento: "HIS-2 / HMP",
        image: "/images/vivaz/santo-amaro/planta-smart-varanda.webp",
      },
      {
        title: "Planta Smart Shaft com Varanda – 2 Dormitórios",
        subtitle: "2 dormitórios com varanda e sala ampla",
        area: "32 m²",
        bedrooms: "2 dormitórios + varanda",
        enquadramento: "HIS-2 / HMP",
        image: "/images/vivaz/santo-amaro/planta-smart-shaft-varanda.webp",
      },
      {
        title: "Planta Conect Max – 2 Dormitórios Amplos",
        subtitle: "A maior metragem do empreendimento",
        area: "36 m²",
        bedrooms: "2 dormitórios amplos",
        enquadramento: "HMP / R2V",
        image: "/images/vivaz/santo-amaro/planta-conect-max.webp",
      },
    ],
  },
  {
    id: "vivaz-mooca",
    slug: "vivaz-mooca",
    name: "Vivaz Mooca",
    shortName: "Mooca",
    regionId: "leste",
    regionLabel: "Zona Leste",
    neighborhood: "Mooca",
    address: "Rua Sapucaia, 55/83 – Mooca (esquina Rua Taquari)",
    proximityHighlight: "Próximo à Estação Belém do Metrô e comércio tradicional da Mooca",
    bedrooms: "1 e 2 dorms",
    areaRange: "24 a 36 m²",
    startingPrice: 225900,
    startingPriceFormatted: "R$ 225.900",
    priceNote: "Plantas Fit, Smart e Conect Max c/ Terraço",
    enquadramentos: ["HIS-1", "HIS-2", "R2V"],
    badge: "Perto do Metrô Belém",
    image: "/images/vivaz/mooca/capa.webp",
    highlights: [
      "Entrada facilitada a partir de R$ 500 + FGTS",
      "Localização tradicional da Zona Leste perto do Metrô",
      "Lazer completo em condomínio fechado",
    ],
    amenitiesList: [
      "Piscina Adulto e Infantil",
      "Academia",
      "Salão de Festas",
      "Churrasqueira",
      "Coworking",
      "Playground",
      "Brinquedoteca",
      "Pet Place",
      "Lavanderia Coletiva",
      "Redário",
    ],
    plans: [
      {
        title: "Planta Fit – 1 Dormitório (Bloco A)",
        subtitle: "Apartamento funcional com entrada facilitada",
        area: "24,49 m²",
        bedrooms: "1 dormitório",
        enquadramento: "HIS-1",
        image: "/images/vivaz/mooca/planta-fit.webp",
      },
      {
        title: "Planta Smart – 2 Dormitórios (Bloco B)",
        subtitle: "2 dormitórios ideais para casal ou família",
        area: "31,78 m²",
        bedrooms: "2 dormitórios",
        enquadramento: "HIS-2",
        image: "/images/vivaz/mooca/planta-smart.webp",
      },
      {
        title: "Planta Smart Acessível – 2 Dormitórios",
        subtitle: "Planta adaptada com circulação ampliada",
        area: "31,52 m²",
        bedrooms: "2 dormitórios",
        enquadramento: "HIS-2",
        image: "/images/vivaz/mooca/planta-smart-acessivel.webp",
      },
      {
        title: "Planta Conect Max com Terraço – 2 Dormitórios",
        subtitle: "Maior espaço com terraço integrado à sala",
        area: "35,65 m²",
        bedrooms: "2 dormitórios + terraço",
        enquadramento: "HIS-2 / R2V",
        image: "/images/vivaz/mooca/planta-conect-max.webp",
      },
    ],
  },
  {
    id: "vivaz-freguesia",
    slug: "vivaz-freguesia-do-o",
    name: "Vivaz Freguesia do Ó",
    shortName: "Freguesia do Ó",
    regionId: "norte",
    regionLabel: "Zona Norte",
    neighborhood: "Freguesia do Ó",
    address: "Av. Itaberaba / Rua Baião Parente – Freguesia do Ó",
    proximityHighlight: "Próximo à futura Linha 6-Laranja do Metrô e Marginal Tietê",
    bedrooms: "2 dorms",
    areaRange: "34 a 40 m²",
    startingPrice: 237800,
    startingPriceFormatted: "R$ 237.800",
    priceNote: "Todas as plantas com 2 dormitórios e opções com varanda",
    enquadramentos: ["HIS-2", "HMP"],
    badge: "Plantas maiores de 2 dorms",
    image: "/images/vivaz/freguesia/capa.webp",
    highlights: [
      "Entrada facilitada a partir de R$ 500 + FGTS",
      "Plantas amplas de 34 m² a 40 m² com 2 dorms",
      "Alto potencial de valorização com a Linha 6-Laranja",
    ],
    amenitiesList: [
      "Piscina Adulto e Infantil",
      "Solarium",
      "Quadra Recreativa",
      "Salão de Festas",
      "Churrasqueiras",
      "Academia",
      "Coworking",
      "Brinquedoteca",
      "Playground",
      "Pet Place",
      "Minimercado",
      "Lavanderia",
    ],
    plans: [
      {
        title: "Planta Smart Reta – 2 Dormitórios",
        subtitle: "2 dormitórios bem planejados e ótima iluminação",
        area: "34 m²",
        bedrooms: "2 dormitórios",
        enquadramento: "HIS-2",
        image: "/images/vivaz/freguesia/planta-smart-reta.webp",
      },
      {
        title: "Planta Smart Deslocada – 2 Dormitórios",
        subtitle: "Distribuição inteligente com cozinha funcional",
        area: "34 m²",
        bedrooms: "2 dormitórios",
        enquadramento: "HIS-2",
        image: "/images/vivaz/freguesia/planta-smart-deslocada.webp",
      },
      {
        title: "Planta Smart Deslocada com Varanda – 2 Dormitórios",
        subtitle: "2 dormitórios com varanda e área de serviço",
        area: "36 m²",
        bedrooms: "2 dormitórios + varanda",
        enquadramento: "HIS-2",
        image: "/images/vivaz/freguesia/planta-smart-varanda.webp",
      },
      {
        title: "Planta Comfort Slim Plus com Varanda – 2 Dormitórios",
        subtitle: "A opção mais espaçosa para máximo conforto",
        area: "40 m²",
        bedrooms: "2 dormitórios + varanda",
        enquadramento: "HIS-2 / HMP",
        image: "/images/vivaz/freguesia/planta-comfort-slim-varanda.webp",
      },
      {
        title: "Implantação do Condomínio – Torre 1",
        subtitle: "Visão geral da piscina, áreas verdes e prumadas",
        area: "Condomínio Clube",
        bedrooms: "Torre Única",
        enquadramento: "Implantação",
        image: "/images/vivaz/freguesia/implantacao.webp",
      },
    ],
  },
  {
    id: "vivaz-barra-funda",
    slug: "vivaz-parque-barra-funda",
    name: "Vivaz Parque Barra Funda",
    shortName: "Parque Barra Funda",
    regionId: "oeste",
    regionLabel: "Zona Oeste",
    neighborhood: "Barra Funda",
    address: "Rua Walfrido de Grammont, 10 – Barra Funda",
    proximityHighlight: "Próximo à Estação Palmeiras-Barra Funda, Parque da Água Branca e Marginal Tietê",
    bedrooms: "1 e 2 dorms",
    areaRange: "24 a 37 m²",
    startingPrice: 231900,
    startingPriceFormatted: "R$ 231.900",
    priceNote: "Plantas Fit, Smart, Smart c/ Varanda e Conect Max",
    enquadramentos: ["HIS-1", "HIS-2", "HMP"],
    badge: "Mobilidade total na Zona Oeste",
    image: "/images/vivaz/barra-funda/capa.webp",
    highlights: [
      "Entrada a partir de R$ 500 + FGTS (renda a partir de R$ 2.550)",
      "Acesso rápido à Estação Barra Funda e Centro",
      "Mais de 20 itens de lazer estilo clube",
    ],
    amenitiesList: [
      "Piscina",
      "Academia & Funcional",
      "Salão de Festas",
      "Espaço Gourmet",
      "Churrasqueira",
      "Coworking",
      "Lavanderia Coletiva",
      "Brinquedoteca",
      "Playground",
      "Espaço Beleza",
      "Redário",
      "Fire Lounge",
    ],
    plans: [
      {
        title: "Planta Fit – 1 Dormitório",
        subtitle: "Ideal para morar perto do metrô ou investir",
        area: "24 m²",
        bedrooms: "1 dormitório",
        enquadramento: "HIS-1 / HIS-2",
        image: "/images/vivaz/barra-funda/planta-fit.webp",
      },
      {
        title: "Planta Smart – 2 Dormitórios",
        subtitle: "2 dormitórios otimizados nos Blocos A e B",
        area: "31 m²",
        bedrooms: "2 dormitórios",
        enquadramento: "HIS-2",
        image: "/images/vivaz/barra-funda/planta-smart.webp",
      },
      {
        title: "Planta Smart Reta com Varanda – 2 Dormitórios",
        subtitle: "2 dormitórios com varanda para curtir o dia a dia",
        area: "33 m²",
        bedrooms: "2 dormitórios + varanda",
        enquadramento: "HIS-2 / HMP",
        image: "/images/vivaz/barra-funda/planta-smart-varanda.webp",
      },
      {
        title: "Planta Conect Max – 2 Dormitórios Amplos",
        subtitle: "Máximo espaço interno na Barra Funda",
        area: "37 m²",
        bedrooms: "2 dormitórios amplos",
        enquadramento: "HMP",
        image: "/images/vivaz/barra-funda/planta-conect-max.webp",
      },
      {
        title: "Implantação Blocos A e B",
        subtitle: "Posicionamento das torres e áreas de lazer",
        area: "Blocos A e B",
        bedrooms: "Lazer Completo",
        enquadramento: "Implantação",
        image: "/images/vivaz/barra-funda/implantacao.webp",
      },
    ],
  },
]

export const SP_REGIONS: RegionInfo[] = [
  {
    id: "sul",
    label: "Zona Sul",
    neighborhood: "Santo Amaro / Socorro",
    propertyId: "vivaz-santo-amaro",
    propertyName: "Vivaz Estação Santo Amaro",
    startingPriceFormatted: "R$ 212.900",
    tagline: "Mobilidade pela Linha 9-Esmeralda e Marginal Pinheiros",
    highlights: ["Estação Socorro CPTM", "1 e 2 dorms • 24 a 36 m²", "HIS-1, HIS-2 e HMP"],
    image: "/images/vivaz/santo-amaro/capa.webp",
  },
  {
    id: "leste",
    label: "Zona Leste",
    neighborhood: "Mooca",
    propertyId: "vivaz-mooca",
    propertyName: "Vivaz Mooca",
    startingPriceFormatted: "R$ 225.900",
    tagline: "Bairro tradicional perto do Metrô Belém e com tudo ao redor",
    highlights: ["Próximo ao Metrô Belém", "1 e 2 dorms • 24 a 36 m²", "HIS-1, HIS-2 e R2V"],
    image: "/images/vivaz/mooca/capa.webp",
  },
  {
    id: "norte",
    label: "Zona Norte",
    neighborhood: "Freguesia do Ó",
    propertyId: "vivaz-freguesia",
    propertyName: "Vivaz Freguesia do Ó",
    startingPriceFormatted: "R$ 237.800",
    tagline: "Plantas maiores de 2 dorms ao lado da futura Linha 6-Laranja",
    highlights: ["Futura Linha 6-Laranja", "2 dorms • 34 a 40 m²", "HIS-2 e HMP"],
    image: "/images/vivaz/freguesia/capa.webp",
  },
  {
    id: "oeste",
    label: "Zona Oeste",
    neighborhood: "Barra Funda",
    propertyId: "vivaz-barra-funda",
    propertyName: "Vivaz Parque Barra Funda",
    startingPriceFormatted: "R$ 231.900",
    tagline: "Conexão rápida com Metrô, CPTM, Terminal e Centro de SP",
    highlights: ["Estação Barra Funda", "1 e 2 dorms • 24 a 37 m²", "HIS-1, HIS-2 e HMP"],
    image: "/images/vivaz/barra-funda/capa.webp",
  },
]

export interface QualificationInput {
  empreendimento: string
  regiao: string
  rendaFamiliar: string
  possuiFgts: string
  valorEntrada: string
  regimeTrabalho: string
  primeiroImovel: string
  prazoCompra: string
}

export interface QualificationResult {
  faixaMcmv: string
  enquadramentoProvavel: string
  subsidioEstimado: string
  score: number
  temperatura: "Quente" | "Morno" | "Inicial"
  resumoCliente: string
}

export function qualificarLeadMcmv(input: QualificationInput): QualificationResult {
  let score = 30
  let faixaMcmv = "Faixa 2 MCMV"
  let enquadramentoProvavel = "HIS-2"
  let subsidioEstimado = "Subsídio de até R$ 55.000 (conforme análise Caixa)"

  switch (input.rendaFamiliar) {
    case "ate-2850":
      faixaMcmv = "Faixa 1 MCMV"
      enquadramentoProvavel = "HIS-1"
      subsidioEstimado = "Subsídio máximo do programa (até R$ 55.000) + menores taxas"
      score += 20
      break
    case "2851-4700":
      faixaMcmv = "Faixa 2 MCMV"
      enquadramentoProvavel = "HIS-1 / HIS-2"
      subsidioEstimado = "Possibilidade de subsídio MCMV + taxas reduzidas Caixa"
      score += 25
      break
    case "4701-8600":
      faixaMcmv = "Faixa 3 MCMV"
      enquadramentoProvavel = "HIS-2 / HMP"
      subsidioEstimado = "Taxas especiais MCMV (menor que financiamento comum)"
      score += 30
      break
    case "acima-8600":
      faixaMcmv = "Faixa 4 / HMP / Mercado"
      enquadramentoProvavel = "HMP / R2V"
      subsidioEstimado = "Condições facilitadas de fluxo direto e financiamento Caixa"
      score += 28
      break
    default:
      score += 15
  }

  if (input.possuiFgts === "sim") score += 15
  else if (input.possuiFgts === "nao-sei") score += 6

  if (input.valorEntrada === "acima-30k") score += 20
  else if (input.valorEntrada === "10k-30k") score += 16
  else if (input.valorEntrada === "ate-10k") score += 12
  else if (input.valorEntrada === "entrada-500") score += 10
  else score += 6

  if (input.primeiroImovel === "sim") score += 8
  if (input.regimeTrabalho === "clt" || input.regimeTrabalho === "servidor") score += 7
  else score += 4

  if (input.prazoCompra === "imediato") score += 10
  else if (input.prazoCompra === "3-meses") score += 7
  else score += 3

  const clampedScore = Math.min(100, Math.max(20, score))
  const temperatura: "Quente" | "Morno" | "Inicial" =
    clampedScore >= 75 ? "Quente" : clampedScore >= 55 ? "Morno" : "Inicial"

  const resumoCliente =
    input.primeiroImovel === "sim"
      ? `Seu perfil se encaixa em ${faixaMcmv} (${enquadramentoProvavel}), com possibilidade de usar FGTS e condições facilitadas de entrada na construtora Vivaz.`
      : `Seu perfil pode financiar nas condições ${enquadramentoProvavel} da Vivaz, com fluxo de entrada facilitado direto com a construtora.`

  return {
    faixaMcmv,
    enquadramentoProvavel,
    subsidioEstimado,
    score: clampedScore,
    temperatura,
    resumoCliente,
  }
}

export const RENDA_LABELS: Record<string, string> = {
  "ate-2850": "Até R$ 2.850",
  "2851-4700": "R$ 2.851 a R$ 4.700",
  "4701-8600": "R$ 4.701 a R$ 8.600",
  "acima-8600": "Acima de R$ 8.600",
}

export const ENTRADA_LABELS: Record<string, string> = {
  "entrada-500": "Entrada facilitada a partir de R$ 500 + FGTS",
  "sem-entrada": "Sem entrada no momento (parcelar com a construtora)",
  "ate-10k": "Até R$ 10.000",
  "10k-30k": "De R$ 10.000 a R$ 30.000",
  "acima-30k": "Acima de R$ 30.000",
}

export const FGTS_LABELS: Record<string, string> = {
  sim: "Sim, tenho saldo de FGTS",
  nao: "Não possuo FGTS",
  "nao-sei": "Não sei / Preciso consultar",
}

export const TRABALHO_LABELS: Record<string, string> = {
  clt: "CLT (Carteira Assinada)",
  autonomo: "Autônomo / MEI",
  servidor: "Servidor Público",
  empresario: "Empresário / Sócio",
}

export const PRAZO_LABELS: Record<string, string> = {
  imediato: "Quero comprar nos próximos 30 dias",
  "3-meses": "Nos próximos 2 a 3 meses",
  pesquisando: "Estou pesquisando para os próximos 6 meses",
}
