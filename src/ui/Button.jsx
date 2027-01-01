const sizes = {
  small: "text-sm px-1 py-1 uppercase font-semibold text-center",
  medium: "text-base px-3 py-3 font-medium",
  large: "text-lg px-4 py-3 font-medium",
};

const variations = {
  primary: "border-none text-brand-50 bg-brand-600 hover:bg-brand-700",
  secondary:
    "border border-solid border-gray-200 text-gray-600 bg-white hover:bg-grey-50",
  danger: "border-none text-red-100 bg-red-700 hover:bg-red-800",
};

export default function Button({
  size = "medium",
  variation = "primary",
  className = "",
  ...props
}) {
  return (
    <button
      className={`cursor-pointer rounded-sm shadow-sm ${sizes[size]} ${variations[variation]} ${className}`}
      {...props}
    />
  );
}
