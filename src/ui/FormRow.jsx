export default function FormRow({ label, error, children }) {
  return (
    <div className="grid grid-cols-[15rem_1fr_1.2fr] items-center gap-6 py-3 not-last:border-b not-last:border-gray-100 first:pt-0 last:pb-0 has-[button]:flex has-[button]:justify-end has-[button]:gap-3">
      {label && (
        <label className="font-medium" htmlFor={children.props.id}>
          {label}
        </label>
      )}
      {children}
      {error && <span className="text-sm text-red-700">{error}</span>}
    </div>
  );
}
