import {
  BookOpen,
  CalendarDays,
  Church,
  HandHeart,
  House,
  MapPin,
  Menu,
  Newspaper,
  Radio,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/core/navigation";

const icons = {
  BookOpen,
  CalendarDays,
  Church,
  HandHeart,
  House,
  MapPin,
  Menu,
  Newspaper,
  Radio,
};

/** Desenha um ícone a partir do nome guardado em core/navigation. */
export function Icon({ name, ...props }: LucideProps & { name: IconName }) {
  const Component = icons[name];
  return <Component aria-hidden {...props} />;
}
