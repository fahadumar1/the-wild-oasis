import BookingTable from "../features/bookings/BookingTable";
import BookingTableOperations from "../features/bookings/BookingTableOperations";

const Bookings = () => {
  return (
    <>
      <div className="flex items-center justify-between">
        <h1>All bookings</h1>
        <BookingTableOperations />
      </div>
      <div className="flex flex-col gap-4">
        <BookingTable />
      </div>
    </>
  );
};

export default Bookings;
