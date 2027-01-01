import { useQuery } from "@tanstack/react-query";
import { getBookings } from "../../services/apiBookings";
import { useSearchParams } from "react-router";
const useBookings = () => {
  const [searchParams] = useSearchParams();
  const filteredValue = searchParams.get("status");
  const sortBy = searchParams.get("sortBy");
  const filter =
    !filteredValue || filteredValue === "all"
      ? null
      : { field: "status", value: filteredValue };
  // Sort
  const [value, direction] = sortBy.split("-");
  const sort = {
    direction,
    value,
  };
  const {
    data: bookings,
    isPending: isLoading,
    isError,
  } = useQuery({
    // filter is like dependency array when ever the filter changes
    // queryFn will execute again.
    queryKey: ["bookings", filter, sort],
    queryFn: () => getBookings({ filter, sort }),
  });

  return { bookings, isLoading, isError };
};
export default useBookings;
