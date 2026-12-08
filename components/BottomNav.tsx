"use client";

import { usePathname } from "next/navigation";
import { House, Layers3, MapPin, Phone } from "lucide-react";

const items = [
  ["/", "Home", House],
  ["/rental-equipment/", "Products", Layers3],
  ["/service-areas/", "Service Areas", MapPin],
  ["/contact/", "Contact", Phone],
] as const;

export function BottomNav() {
  const pathname = usePathname();
  return <nav className="bottom-nav" aria-label="Quick navigation">
    {items.map(([href, label, Icon]) => {
      const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
      return <a key={href} href={href} aria-current={active ? "page" : undefined}>
        <Icon size={19} aria-hidden="true" /><span>{label}</span>
      </a>;
    })}
  </nav>;
}
