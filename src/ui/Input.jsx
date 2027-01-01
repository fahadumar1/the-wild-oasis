const Input = ({ className = "", ...props }) => {
  return (
    <input
      className={`w-full rounded-sm border border-gray-300 px-[1.2rem] py-[0.8rem] shadow-sm ${className}`}
      {...props}
    />
  );
};

export default Input;
