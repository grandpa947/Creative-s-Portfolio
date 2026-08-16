import type { ElementType } from "react";
import {
  BrowserIcon,
  CodeIcon,
  UxIcon,
  GraphicIcon,
} from "./icons";
import type { Service } from "@/lib/data";

const ICONS: Record<Service["icon"], ElementType> = {
  browser: BrowserIcon,
  code: CodeIcon,
  ux: UxIcon,
  graphic: GraphicIcon,
};

export default function ServiceIcon({
  icon,
  className,
}: {
  icon: Service["icon"];
  className?: string;
}) {
  const Cmp = ICONS[icon];
  return <Cmp className={className} aria-hidden="true" />;
}
