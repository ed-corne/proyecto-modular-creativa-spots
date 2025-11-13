import { HiUserGroup } from "react-icons/hi";
import BtnLogOut from "@/components/ui/BtnLogOut";
import Link from "next/link";

const OthersPage = () => {
  const links = [
    {
      name: "Comunidades",
      desc: "Únete y participa en grupos",
      href: "/communities",
      icon: HiUserGroup,
    },
  ];

  return (
    <div className="m-3 flex flex-col gap-4">
      {/* Encabezado */}
      <div className="mb-2">
        <h2 className="text-lg font-semibold text-white">Otras Secciones</h2>
        <p className="text-sm text-gray-400">
          Accede a más apartados y utilidades
        </p>
      </div>

      {/* Links */}
      <div className="flex flex-col gap-3">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.name}
              href={link.href}
              className="flex  items-center justify-start rounded-lg border border-transparent bg-gunmetal p-3 shadow-sm transition hover:border-charcoal hover:bg-charcoal hover:text-jasper"
            >
              <Icon className="text-2xl text-platinum" />
              <div className="ml-4">
                <p className="font-medium">{link.name}</p>
                <p className=" text-xs text-gray-400">{link.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Separador */}
      <div className="my-2 border-t border-gray-700" />

      {/* Logout */}
      <div>
        <BtnLogOut />
      </div>
    </div>
  );
};

export default OthersPage;
