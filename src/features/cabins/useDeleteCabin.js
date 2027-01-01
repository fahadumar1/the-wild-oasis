import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteCabin as deleteCabinApi } from "../../services/apiCabins";

export const useDeleteCabin = () => {
  // Gives us access to the query client, which manages the cache
  const queryClient = useQueryClient();
  // useMutation is used to create, update or delete server data
  const { isPending: isDeleting, mutate: deleteCabin } = useMutation({
    // The function that performs the mutation
    mutationFn: deleteCabinApi,

    // Runs if the deletion succeeds:
    // mark the cached cabins as stale so they get refetched
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cabins"] });
      toast.success("Cabins successfully deleted");
    },

    // Runs if mutationFn throws an error
    onError: (err) => toast.error(err.message),
  });

  return { isDeleting, deleteCabin };
};
