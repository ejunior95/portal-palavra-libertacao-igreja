/** Ícones pelo nome do lucide, igual no lucide-react e no lucide-react-native. */
export type IconName =
  | "House"
  | "CalendarDays"
  | "Radio"
  | "BookOpen"
  | "Menu"
  | "HandHeart"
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

/** Menu do topo, no desktop. */
export const headerItems: { label: string; path: string }[] = [
  { label: "Início", path: "/" },
  { label: "Agenda", path: "/agenda" },
  { label: "Ao vivo", path: "/ao-vivo" },
  { label: "Palavra", path: "/palavra" },
  { label: "Notícias", path: "/noticias" },
  { label: "Quem somos", path: "/sobre" },
  { label: "Contato", path: "/contato" },
];

export function isActivePath(current: string, path: string) {
  return path === "/" ? current === "/" : current.startsWith(path);
}

/** Em telas internas, acende a aba Mais. */
export function activeTabPath(current: string) {
  const inside = moreItems.some((item) => isActivePath(current, item.path));
  return inside
    ? "/mais"
    : tabs.find((tab) => isActivePath(current, tab.path))?.path;
}
