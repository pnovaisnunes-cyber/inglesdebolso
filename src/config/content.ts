export type MediaItem = { src: string; alt: string; label: string; ratio: '1:1' | '2:3' | '3:2' | '3:4' }
export type ProductItem = MediaItem & { eyebrow: string; title: string; description: string }

export const pageContent = {
  urgencyBar: {
    enabled: false,
    text: '',
  },
  hero: {
    image: '/images/hero-mockup.svg',
    imageAlt: 'Coleção de mapas mentais de inglês do Inglês de Bolso para imprimir e revisar',
    headline: '==+320 mapas mentais== para aprender e revisar inglês em ==20 minutos por dia==',
    body: 'Estude ==do básico ao avançado== com mapas ilustrados e organizados por nível, fáceis de revisar pelo celular, tablet ou impressos — ==sem apostila densa e sem decorar regra solta==.',
    ctaLabel: 'Quero garantir agora',
    securityImage: '/images/selos-seguranca-compra.svg',
    securityImageAlt: 'Selos de compra segura, satisfação garantida e privacidade protegida',
  },
  results: {
    title: 'Veja o que dizem ==quem já estuda com os mapas==',
    items: [
      { src: '/images/resultado-01.svg', alt: 'Depoimento de Gustavo Lima sobre os mapas mentais de Estrutura de Frases', label: 'Depoimento · Gustavo Lima', ratio: '2:3' as const },
      { src: '/images/resultado-02.svg', alt: 'Depoimento de Juliana Torres sobre os mapas mentais de Tempos Verbais', label: 'Depoimento · Juliana Torres', ratio: '2:3' as const },
      { src: '/images/resultado-03.svg', alt: 'Depoimento de Fernanda Melo sobre os mapas mentais de Travel Vocabulary', label: 'Depoimento · Fernanda Melo', ratio: '2:3' as const },
      { src: '/images/resultado-04.svg', alt: 'Depoimento de Thiago Rocha sobre o mapa mental de Listening', label: 'Depoimento · Thiago Rocha', ratio: '2:3' as const },
      { src: '/images/resultado-05.svg', alt: 'Depoimento de Carlos Mendes sobre os mapas mentais de Phrasal Verbs', label: 'Depoimento · Carlos Mendes', ratio: '2:3' as const },
      { src: '/images/resultado-06.svg', alt: 'Depoimento de Amanda Ribeiro sobre o mapa mental de Present Perfect', label: 'Depoimento · Amanda Ribeiro', ratio: '2:3' as const },
    ],
  },
  previews: {
    title: 'Veja o ==material por dentro==',
    items: [
      { src: '/images/preview-01.svg', alt: 'Mapa mental nível A1 verbo to be', label: 'A1 · Verbo to be', ratio: '2:3' as const },
      { src: '/images/preview-02.svg', alt: 'Mapa mental nível A2 rotina diária', label: 'A2 · Rotina diária', ratio: '2:3' as const },
      { src: '/images/preview-03.svg', alt: 'Mapa mental nível B1 present perfect', label: 'B1 · Present perfect', ratio: '2:3' as const },
      { src: '/images/preview-04.svg', alt: 'Mapa mental nível B2 phrasal verbs', label: 'B2 · Phrasal verbs', ratio: '2:3' as const },
      { src: '/images/preview-05.svg', alt: 'Mapa mental nível C1 conectores', label: 'C1 · Conectores', ratio: '2:3' as const },
      { src: '/images/preview-06.svg', alt: 'Mapa mental nível C2 expressões avançadas', label: 'C2 · Expressões avançadas', ratio: '2:3' as const },
    ],
  },
  modulesSection: { title: 'O que você vai encontrar ==dentro do kit==' },
  modules: [
    { src: '/images/modulo-01.svg', alt: 'Módulo do zero ao A2', label: 'Módulo 01', ratio: '1:1' as const, eyebrow: 'Módulo 01', title: 'Do zero ao A2', description: '110 mapas: fundamentos, verbo to be, presente, passado e futuro inicial, vocabulário básico, rotina, compras, restaurante, hotel, aeroporto e conversas simples — organizados por nível para você saber exatamente onde está.' },
    { src: '/images/modulo-02.svg', alt: 'Módulo B1 e B2 na prática', label: 'Módulo 02', ratio: '1:1' as const, eyebrow: 'Módulo 02', title: 'B1 e B2 na prática', description: '110 mapas: tempos verbais, condicionais, comparativos, opiniões, histórias, phrasal verbs, reuniões, e-mails, entrevistas e inglês profissional, em mapas visuais para revisar sem se perder.' },
    { src: '/images/modulo-03.svg', alt: 'Módulo C1 e C2 avançado', label: 'Módulo 03', ratio: '1:1' as const, eyebrow: 'Módulo 03', title: 'C1 e C2 avançado', description: '100 mapas: estruturas avançadas, vocabulário preciso, conectores, argumentação, apresentações, nuances, estilo formal e informal e produção avançada para quem quer ir além do intermediário.' },
  ],
  bonusesSection: { title: 'Você também recebe ==3 bônus especiais==' },
  bonuses: [
    { src: '/images/bonus-01.svg', alt: 'Bônus 500 frases com pronúncia', label: 'Bônus 01', ratio: '1:1' as const, eyebrow: 'Bônus 01', title: '500 frases com pronúncia', description: 'Frases úteis para conversas, viagens, trabalho, mensagens e situações do dia a dia, com pronúncia para escutar, repetir e treinar.', value: '' },
    { src: '/images/bonus-02.svg', alt: 'Bônus plano diário de estudos', label: 'Bônus 02', ratio: '1:1' as const, eyebrow: 'Bônus 02', title: 'Plano diário de estudos', description: 'Saiba exatamente qual mapa abrir a cada dia, em sessões de 20 minutos, e avance sem ficar perdido nem deixar o material parado.', value: '' },
    { src: '/images/bonus-03.svg', alt: 'Bônus phrasal verbs e expressões', label: 'Bônus 03', ratio: '1:1' as const, eyebrow: 'Bônus 03', title: 'Phrasal verbs e expressões', description: 'Os phrasal verbs e as expressões mais usados no inglês real, com significado, exemplos e aplicação no dia a dia.', value: '' },
  ],
  offersSection: {
    title: 'Escolha sua ==oferta==',
    paymentSecurityImage: '/images/metodos-pagamento-seguranca.svg',
    paymentSecurityAlt: 'Métodos de pagamento e selos de compra segura, satisfação garantida e privacidade protegida',
  },
  offers: {
    simple: {
      title: 'Oferta Básica',
      items: ['+320 mapas mentais de inglês imprimíveis', 'Do básico ao avançado, por nível A1 a C2', '3 módulos organizados para revisar', 'Celular, tablet, computador ou impresso'],
      previousPrice: '', installmentCount: 0, installmentValue: '', cashValue: 'R$ 19,90', ctaLabel: 'Quero a Oferta Básica',
    },
    complete: {
      badge: 'Melhor custo-benefício', title: 'Oferta Completa',
      items: [
        { label: '+320 mapas mentais de inglês imprimíveis' },
        { label: 'Do básico ao avançado, por nível A1 a C2' },
        { label: 'Bônus 01: 500 frases com pronúncia' },
        { label: 'Bônus 02: plano diário de estudos' },
        { label: 'Bônus 03: phrasal verbs e expressões' },
      ],
      previousPrice: '', installmentCount: 0, installmentValue: '', cashValue: 'R$ 37,90', ctaLabel: 'Quero a Oferta Completa',
    },
    popup: {
      eyebrow: 'Espere! Não saia ainda...',
      message: 'Você escolheu a Oferta Básica. Na Oferta Completa, você também recebe as 500 frases com pronúncia, o plano diário de estudos e phrasal verbs e expressões:',
      title: 'Oferta Completa', previousPrice: '', installmentCount: 0, installmentValue: '', cashValue: 'R$ 37,90',
      ctaLabel: 'Quero a Oferta Completa', secondaryLabel: 'Continuar com a Básica',
    },
  },
  guarantee: {
    image: '/images/selo-garantia-7-dias.svg',
    imageAlt: 'Selo de garantia',
    days: 7,
    title: 'Garantia a definir',
    body: 'O prazo e as condições da garantia serão preenchidos aqui antes da publicação, conforme a condição real definida para esta oferta.',
  },
  faqSection: { title: 'Perguntas frequentes' },
  faq: [
    { question: 'É para quem está começando?', answer: 'Sim. O material foi pensado para quem sabe pouco, se confunde com as regras ou trava na hora de falar. Os mapas organizam cada tema visualmente para consulta e revisão rápida.' },
    { question: 'Isso promete fluência?', answer: 'Não. A proposta é organizar o inglês em mapas mentais para você revisar, entender a lógica e destravar com prática. Fluência depende de prática contínua.' },
    { question: 'O produto é físico ou digital?', answer: 'Digital. Os mapas mentais são em PDF para usar no celular, computador ou imprimir.' },
    { question: 'Qual a diferença entre a Básica e a Completa?', answer: 'A Básica traz os +320 mapas mentais nos 3 módulos, do A1 ao C2. A Completa adiciona os 3 bônus: 500 frases com pronúncia, plano diário de estudos e phrasal verbs e expressões.' },
    { question: 'Preciso de experiência com aplicativo?', answer: 'Não. É só abrir o PDF no celular, tablet ou computador, ou imprimir os mapas quando quiser.' },
  ],
  footer: { brand: 'Inglês de Bolso', copyright: '© 2026 Inglês de Bolso' },
}
