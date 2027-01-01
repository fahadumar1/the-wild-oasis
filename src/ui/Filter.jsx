import { useSearchParams } from "react-router";
const Filter = ({ filterField, options }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentFilter = searchParams.get(filterField) || options.at(0).value;
  const buttonClass =
    "rounded-sm border-none px-[0.8rem] py-[0.44rem] text-sm font-medium transition-all duration-300 enabled:hover:bg-brand-600 enabled:hover:text-brand-50 ";

  const handleClick = (value) => {
    searchParams.set(filterField, value);
    setSearchParams(searchParams);
  };
  return (
    <div className="flex gap-[0.4rem] rounded-sm border border-gray-100 bg-white p-[0.4rem] shadow-sm">
      {options.map((option) => (
        <button
          type="button"
          className={`${buttonClass} ${option.value === currentFilter && "bg-brand-600 text-brand-50"} cursor-pointer`}
          onClick={() => handleClick(option.value)}
          disabled={option.value === currentFilter}
          key={option.value}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
export default Filter;
