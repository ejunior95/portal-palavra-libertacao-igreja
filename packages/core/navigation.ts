/** Ícones pelo nome do lucide, igual no lucide-react e no lucide-react-native. */
export type IconName =
  | "House"
  | "CalendarDays"
  | "Radio"
  | "BookOpen"
  | "BookOpenText"
  | "Menu"
  | "HandHeart"
  | "Music"
  | "Newspaper"
  | "Church"
  | "MapPin";

export type NavItem = { label: string; path: string; icon: IconName };

/** Barra inferior do celular e, no futuro, as abas do app. */
export const tabs: NavItem[] = [
  { label: "Início", path: "/", icon: "House" },
  { label: "Agenda", path: "/agenda", icon: "CalendarDays" },
  { label: "Ao vivo", path: "/ao-vivo", icon: "Radio" },
  { label: "Palavra", path: "/palavra", icon: "BookOpen" },
  { label: "Mais", path: "/mais", icon: "Menu" },
];

/** Telas que ficam dentro da aba Mais. */
export const moreItems: (NavItem & { hint: string })[] = [
  {
    label: "Pedido de oração",
    path: "/oracao",
    icon: "HandHeart",
    hint: "Conte com a nossa intercessão",
  },
  {
    label: "Bíblia",
    path: "/biblia",
    icon: "BookOpenText",
    hint: "Leia e entenda cada passagem",
  },
  {
    label: "Cante com Expressão de Louvor",
    path: "/louvor",
    icon: "Music",
    hint: "A canção de cada culto, com a letra",
  },
  {
    label: "Notícias",
    path: "/noticias",
    icon: "Newspaper",
    hint: "O que acontece no mundo gospel",
  },
  {
    label: "Quem somos",
    path: "/sobre",
    icon: "Church",
    hint: "Nossa história, missão e valores",
  },
  {
    label: "Contato e endereço",
    path: "/contato",
    icon: "MapPin",
    hint: "Fale com a gente e veja como chegar",
  },
];

/**
 * Menu do topo, no desktop. Oito itens não cabem em 1024 px: o logotipo já leva ao
 * início, e a home leva às notícias quando há alguma.
 */
export const headerItems: { label: string; path: string }[] = [
  { label: "Agenda", path: "/agenda" },
  { label: "Ao vivo", path: "/ao-vivo" },
  { label: "Palavra", path: "/palavra" },
  { label: "Bíblia", path: "/biblia" },
  { label: "Louvor", path: "/louvor" },
  { label: "Quem somos", path: "/sobre" },
  { label: "Contato", path: "/contato" },
];

export function isActivePath(current: string, path: string) {
  return path === "/" ? current === "/" : current.startsWith(path);
}

/** Em telas internas, acende a aba Mais. A Bíblia fica com a Palavra. */
export function activeTabPath(current: string) {
  if (isActivePath(current, "/biblia")) return "/palavra";
  const inside = moreItems.some((item) => isActivePath(current, item.path));
  return inside
    ? "/mais"
    : tabs.find((tab) => isActivePath(current, tab.path))?.path;
}
