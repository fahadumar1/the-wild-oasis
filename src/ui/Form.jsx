export default function Form({ type = "regular", className = "", ...props }) {
  const styles =
    type === "modal"
      ? "w-200"
      : "rounded-md border border-gray-100 bg-white px-10 py-6";

  return (
    <form
      className={`overflow-hidden text-sm ${styles} ${className}`}
      {...props}
    />
  );
}
