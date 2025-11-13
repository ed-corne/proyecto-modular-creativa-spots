import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import BtnLogIn from "@/components/ui/BtnLogIn";
import { oswald } from "@/utils/fonts";

export default function Home() {
  return (
    <>
      <main className="flex  w-full flex-col items-center p-6">
        <Hero />
        <HowItWorks />
      </main>
    </>
  );
}
