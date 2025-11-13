"use client";
import { redirect } from "next/navigation";
import { IoLogOut } from "react-icons/io5";

function BtnLogOut() {
  return (
    <div>
      <form action="/auth/signout" method="post">
        <button
          className="flex w-full items-center justify-start gap-2 rounded-md bg-red-700 p-3 text-sm font-medium text-platinum hover:bg-red-600 hover:text-platinum"
          type="submit"
        >
          <IoLogOut className="mx-2 w-6 text-2xl" />
          <p>Cerrar sesion</p>
        </button>
      </form>
    </div>
  );
}

export default BtnLogOut;
