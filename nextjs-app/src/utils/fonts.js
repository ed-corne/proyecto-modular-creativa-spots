import { Oswald } from "next/font/google";
import { Inter } from "next/font/google";
import { Manrope } from "next/font/google";

export const oswald = Oswald({
  weight: ["600", "700"],
  style: ["normal"],
  subsets: ["latin"],
});

export const inter = Inter({
  weight: ["400", "500"],
  style: ["normal"],
  subsets: ["latin"],
});

export const manrope = Manrope({
  weight: ["500", "600"],
  style: ["normal"],
  subsets: ["latin"],
});
