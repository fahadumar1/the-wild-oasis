import CabinTable from "../features/cabins/CabinTable";
import AddCabin from "../features/cabins/AddCabin";
import CabinTableOperations from "../features/cabins/CabinTableOperations";
const Cabins = () => {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1>All cabins</h1>
        <CabinTableOperations />
      </div>
      <div className="flex flex-col gap-4">
        <CabinTable />
        <AddCabin />
      </div>
    </>
  );
};

export default Cabins;
