const CustomInput = ({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  as = "input",
  className = "",
  rows,
  ...props
}) => {
  const Component = as; // input o textarea
  return (
    <div className="flex w-full flex-col">
      {label && <label className="mb-1 text-xs text-gray-300">{label}</label>}
      <Component
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        type={as === "input" ? type : undefined}
        rows={as === "textarea" ? rows : undefined}
        className={`w-full rounded-xl bg-gunmetal px-4 py-3 pr-12 text-white outline-none focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${className}`}
        {...props}
      />
    </div>
  );
};

export default CustomInput;
