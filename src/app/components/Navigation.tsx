"use client";

import { useCallback } from "react";

const navigation = [
  { name: "About", href: "#about" },
  { name: "Team", href: "#team" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

export default function Navigation() {
  const handleSmoothScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  }, []);

  return (
    <div className="flex items-center gap-8">
      {navigation.map((item) => (
        <a
          key={item.name}
          href={item.href}
          onClick={(e) => handleSmoothScroll(e, item.href)}
          className="transition-colors hover:text-white"
        >
          {item.name}
        </a>
      ))}
    </div>
  );
}

