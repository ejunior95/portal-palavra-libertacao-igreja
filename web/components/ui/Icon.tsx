import {
  BookOpen,
  BookOpenText,
  CalendarDays,
  Church,
  HandHeart,
  House,
  MapPin,
  Menu,
  Music,
  Newspaper,
  Radio,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@cepl/core/navigation";

const icons = {
  BookOpen,
  BookOpenText,
  CalendarDays,
  Church,
  HandHeart,
  House,
  MapPin,
  Menu,
  Music,
  Newspaper,
  Radio,
};

/** Desenha um ícone a partir do nome guardado em @cepl/core/navigation. */
export function Icon({ name, ...props }: LucideProps & { name: IconName }) {
  const Component = icons[name];
  return <Component aria-hidden {...props} />;
}
