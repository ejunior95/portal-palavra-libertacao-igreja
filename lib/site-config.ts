export const siteConfig = {
  name: "Palavra de Libertação",
  tagline: "Uma igreja onde a Palavra transforma vidas",
  description:
    "Igreja Palavra de Libertação — um lugar de fé, comunhão e esperança. Venha nos visitar e experimentar o amor de Deus.",

  address: {
    street: "Rua Exemplo, 123",
    neighborhood: "Centro",
    city: "Sua Cidade",
    state: "UF",
    zip: "00000-000",
    full: "Rua Exemplo, 123 — Centro, Sua Cidade/UF",
  },

  contact: {
    phone: "(00) 0000-0000",
    phoneLink: "tel:+5500000000000",
    whatsapp: "https://wa.me/5500000000000",
    whatsappLabel: "(00) 00000-0000",
    email: "contato@palavradelibertacao.org.br",
  },

  social: {
    instagram: "#",
    facebook: "#",
    youtube: "#",
  },

  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197576!2d-46.6333!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjgiUyA0NsKwMzcnNTkuOSJX!5e0!3m2!1spt-BR!2sbr!4v1",

  about: {
    intro:
      "A Igreja Palavra de Libertação nasceu com o propósito de levar a mensagem do Evangelho a todas as pessoas, promovendo libertação espiritual, cura e restauração por meio da Palavra de Deus.",
    history:
      "Fundada com a visão de ser uma comunidade acolhedora e transformadora, nossa igreja cresceu ao longo dos anos mantendo o compromisso com a pregação fiel das Escrituras e o cuidado pastoral com cada membro e visitante.",
    mission:
      "Proclamar o Evangelho de Jesus Cristo, discipular pessoas e transformar vidas por meio do poder da Palavra de Deus.",
    vision:
      "Ser uma igreja relevante, acolhedora e cheia do Espírito Santo, que impacta famílias, a cidade e as nações com o amor de Cristo.",
    values: [
      {
        title: "Fé",
        description: "Confiamos no poder transformador da Palavra de Deus.",
      },
      {
        title: "Amor",
        description: "Acolhemos cada pessoa com o amor incondicional de Cristo.",
      },
      {
        title: "Comunhão",
        description: "Valorizamos a união e o cuidado mútuo entre irmãos.",
      },
      {
        title: "Adoração",
        description: "Cultuamos a Deus em espírito e em verdade.",
      },
    ],
  },

  services: [
    {
      id: "domingo-manha",
      day: "Domingo",
      time: "10:00",
      name: "Culto de Celebração",
      description:
        "Momento de adoração, louvor e pregação da Palavra. Traga sua família e venha celebrar conosco a bondade de Deus.",
      featured: true,
    },
    {
      id: "domingo-noite",
      day: "Domingo",
      time: "18:00",
      name: "Culto da Noite",
      description:
        "Culto especial com louvor intenso e ministração da Palavra para encerrar o domingo em comunhão.",
      featured: true,
    },
    {
      id: "quarta",
      day: "Quarta-feira",
      time: "19:30",
      name: "Culto de Oração e Ensino",
      description:
        "Encontro de oração, estudo bíblico e busca pela presença de Deus no meio da semana.",
      featured: false,
    },
    {
      id: "sabado",
      day: "Sábado",
      time: "15:00",
      name: "Escola Bíblica",
      description:
        "Estudo bíblico para todas as idades. Um tempo de aprendizado e crescimento espiritual.",
      featured: false,
    },
  ],

  nav: [
    { label: "Início", href: "/" },
    { label: "Sobre", href: "/sobre" },
    { label: "Cultos", href: "/cultos" },
    { label: "Contato", href: "/contato" },
  ],
} as const;
