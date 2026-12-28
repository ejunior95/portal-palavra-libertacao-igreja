/**
 * Dados da igreja. Tudo que aparece no site e se repete sai daqui.
 *
 * Os campos marcados com EXEMPLO ainda não são reais: troque antes de publicar.
 */
export const church = {
  acronym: "CEPL",
  name: "Palavra de Libertação",
  denomination: "Comunidade Evangélica",
  fullName: "Comunidade Evangélica Palavra de Libertação",
  tagline: "Uma igreja onde a Palavra transforma vidas.",
  description:
    "Comunidade Evangélica Palavra de Libertação: um lugar de fé, comunhão e esperança. Veja a agenda, assista aos cultos ao vivo, envie seu pedido de oração e venha nos visitar.",

  /** Fuso usado em toda a agenda, mesmo com o servidor em outro país. */
  timeZone: "America/Sao_Paulo",

  // EXEMPLO
  address: {
    street: "Alameda Itaporanga, 632",
    neighborhood: "Vila Nova Sorocaba",
    city: "Sorocaba",
    state: "SP",
    zip: "18070-690",
  },

  // EXEMPLO. `number` no formato internacional, só dígitos: 55 + DDD + número.
  contact: {
    phone: { label: "(00) 0000-0000", number: "550000000000" },
    whatsapp: { label: "(00) 00000-0000", number: "5500000000000" },
    email: "contato.cepl2026@gmail.com",
  },

  /**
   * Nome do perfil, sem @ e sem link. Enquanto for null, o site esconde tudo
   * que depende daquela rede.
   */
  social: {
    instagram: "palavrade_libertacao",
    youtube: "CEPL-oficial",
    facebook: "ceplsorocaba",
  } as SocialHandles,

  about: {
    intro:
      "A Comunidade Evangélica Palavra de Libertação nasceu com o propósito de levar a mensagem do Evangelho a todas as pessoas, promovendo libertação espiritual, cura e restauração por meio da Palavra de Deus.",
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
        description:
          "Acolhemos cada pessoa com o amor incondicional de Cristo.",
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
};

export type SocialHandles = {
  instagram: string | null;
  youtube: string | null;
  facebook: string | null;
};

const { street, neighborhood, city, state, zip } = church.address;

export const addressLines = [
  `${street}, ${neighborhood}`,
  `${city}/${state}, CEP ${zip}`,
] as const;

/** Endereço em uma linha, usado para achar a igreja no Google Maps. */
export const fullAddress = `${street}, ${neighborhood}, ${city} - ${state}, ${zip}`;
