import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi2";
function BtnLogIn() {
  return (
    <Link
      className="hover:scale-102 group flex w-full items-center justify-center space-x-2 rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-400 px-6 py-3 text-sm font-semibold transition-all duration-300 sm:w-auto sm:px-8 sm:py-4 sm:text-base"
      href={"/login"}
    >
      <span>Comenzar</span>
      <HiOutlineArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />
    </Link>
  );
}

export default BtnLogIn;
