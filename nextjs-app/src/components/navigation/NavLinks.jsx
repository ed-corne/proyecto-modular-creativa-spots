"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GoHomeFill, GoPersonFill } from "react-icons/go";
import { RiSearchFill, RiAddBoxFill } from "react-icons/ri";
import { TiThMenu } from "react-icons/ti";

const links = [
  { name: "Inicio", href: "/home", icon: GoHomeFill },
  { name: "Buscar", href: "/search", icon: RiSearchFill },
  { name: "Publicar", href: "/create", icon: RiAddBoxFill },
  { name: "Perfil", href: "/profile", icon: GoPersonFill },
];

function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {/* Links principales */}
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={`flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gunmetal p-3 text-sm font-medium hover:bg-indigo-600 hover:text-platinum md:flex-none md:justify-start md:p-2 md:px-3
              ${pathname === link.href ? "bg-charcoal text-cyan-300" : ""}
            `}
          >
            <Icon className="mx-2 w-6 text-2xl" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}

      {/* Separador */}
      <div className="hidden h-auto w-full grow rounded-md bg-gunmetal md:block"></div>

      {/* Ajustes (Empujado abajo con mt-auto) */}
      <Link
        href={"/others"}
        className={`mt-auto flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gunmetal p-3 text-sm font-medium hover:bg-indigo-600 hover:text-platinum md:flex-none md:justify-start md:p-2 md:px-3
            ${pathname === "/others" ? "bg-charcoal text-cyan-300" : ""}`}
      >
        <TiThMenu className="mx-2 w-6 text-2xl" />
        <p className="hidden md:block">Mas</p>
      </Link>
    </>
  );
}

export default NavLinks;
