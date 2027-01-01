import { useQuery } from "@tanstack/react-query";
import { getCabins } from "../../services/apiCabins";
export const useCabins = () => {
  // useQuery is custom Hooks we pass the object with two things
  // 1. queryKey: this will unique idenitfy this data that we
  // are going to query here. It is need to be array.
  // This identify each data so that when we use this key on
  // other page it will read data from the cache
  // 2. queryFn: is responsible for the fetching data from API
  //  function that we specfiy here needs to return a promise
  const {
    isPending,
    isError,
    data: cabins,
  } = useQuery({
    queryKey: ["cabins"],
    queryFn: getCabins,
  });
  return { isPending, isError, cabins };
};
