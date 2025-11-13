"use client";
import { usePostWizard } from "@/hooks/usePostWizard";
import Step1Image from "./Step1Image";
import Step2Details from "./Step2Details";
import Step3Location from "./Step3Location";
import Step4Result from "./Step4Result";

const PostWizard = () => {
  const wizard = usePostWizard();

  return (
    <div className="rounded text-white ">
      {wizard.step === 1 && <Step1Image wizard={wizard} />}
      {wizard.step === 2 && <Step2Details wizard={wizard} />}
      {wizard.step === 3 && <Step3Location wizard={wizard} />}
      {wizard.step === 4 && <Step4Result wizard={wizard} />}
    </div>
  );
};

export default PostWizard;
