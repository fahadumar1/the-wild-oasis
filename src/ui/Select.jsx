const Select = ({ type, children, ...props }) => {
  return (
    <select
      className={`rounded-sm border bg-white px-2 py-3 text-sm font-medium shadow-sm ${
        type === "white" ? "border-gray-100" : "border-gray-300"
      }`}
      {...props}
    >
      {children}
    </select>
  );
};

export default Select;
