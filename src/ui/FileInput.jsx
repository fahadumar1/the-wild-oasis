export default function FileInput(props) {
  return (
    <input
      type="file"
      className="rounded-sm text-sm file:mr-3 file:cursor-pointer file:rounded-sm file:border-none file:bg-brand-600 file:px-3 file:py-2 file:font-medium file:text-brand-50 file:transition-colors file:duration-200 file:hover:bg-brand-700"
      {...props}
    />
  );
}
