import { oswald } from "@/utils/fonts";

const CustomTitle = ({ children, fontSize = "text-3xl" }) => {
  return (
    <h2
      className={`${fontSize} bg-gradient-to-r from-indigo-700 to-cyan-500 bg-clip-text  font-bold text-transparent md:mt-10 md:text-center`}
    >
      {children}
    </h2>
  );
};

export default CustomTitle;
