const Textarea = ({ className = "", ...props }) => {
  return (
    <textarea
      className={`h-16 w-full rounded-[5px] border border-gray-300 bg-white px-2 py-2 shadow-sm ${className}`}
      {...props}
    />
  );
};
export default Textarea;
