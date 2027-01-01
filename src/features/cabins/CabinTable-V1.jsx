import Spinner from "../../ui/Spinner";
import CabinRow from "./CabinRow";
import { useCabins } from "./useCabins";
const CabinTable = () => {
  const { isPending, cabins } = useCabins();
  if (isPending) return <Spinner />;
  return (
    <div
      className="overflow-hidden rounded-[7px] border border-gray-200 bg-gray-50 text-2xl"
      role="table"
    >
      <div
        className="text- grid grid-cols-[0.6fr_1.8fr_2.2fr_1fr_1fr_1fr] border-b border-gray-100 bg-white px-10 py-6 text-sm font-semibold tracking-wide text-gray-600 uppercase"
        role="row"
      >
        <div></div>
        <div>Cabin</div>
        <div>Capacity</div>
        <div>Price</div>
        <div>Discount</div>
        <div className="text-center">Actions</div>
      </div>
      {cabins.map((cabin) => (
        <CabinRow cabin={cabin} key={cabin.id} />
      ))}
    </div>
  );
};

export default CabinTable;
