import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateSetting as updateSettingApi } from "../../services/apiSettings";
export const useUpdateSetting = () => {
  const queryClient = useQueryClient();
  const { isPending: isUpdating, mutate: updateSetting } = useMutation({
    mutationFn: (newSetting) => updateSettingApi(newSetting),
    onSuccess: () => {
      toast.success("Setting updated successfully");
      queryClient.invalidateQueries("settings");
    },
    onError: () => {
      toast.error("Error updating settings");
    },
  });
  return { isUpdating, updateSetting };
};
