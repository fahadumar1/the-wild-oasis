import { useSearchParams } from "react-router";
import Select from "./Select";
const Sort = ({ options }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const handleChange = (e) => {
    searchParams.set("sortBy", e.target.value);
    setSearchParams(searchParams);
  };

  return (
    <Select
      value={searchParams.get("sortBy") || options.at(0).value}
      type="white"
      onChange={(e) => handleChange(e)}
    >
      {options.map((option) => (
        <option value={option.value} key={option.value}>
          {option.label}
        </option>
      ))}
    </Select>
  );
};

export default Sort;
