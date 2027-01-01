import { useForm } from "react-hook-form";
import { useCreateCabin } from "./useCreateCabin";
import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FormRow from "../../ui/FormRow";
import Textarea from "../../ui/Textarea";
import FileInput from "../../ui/FileInput";
import { useUpdateCabin } from "./useUpdateCabin";

const CreateCabinForm = ({ cabinToEdit = {}, handleClose }) => {
  const { id: editId, ...editValues } = cabinToEdit;
  const isEditSession = Boolean(editId);
  // useForm will give us few function that we can use
  // 1. register: will give the field function like onChange, onBlur
  // as props inside the we write the id of input field
  // 2. handleSubmit
  // 3. reset will reset the form value
  // 4. getValues will give the values of other fields
  const { register, handleSubmit, reset, getValues, formState } = useForm({
    defaultValues: isEditSession ? editValues : {},
  });
  const { errors } = formState;
  const { createCabin, isCreating } = useCreateCabin();
  const { updateCabin, isUpdating } = useUpdateCabin();
  const onSubmit = (data) => {
    if (isEditSession) {
      const image =
        typeof data.image === "string"
          ? data.image // input not touched
          : (data.image?.[0] ?? cabinToEdit.image); // new file, or else the old one
      // We can also place success handler on the mutate too
      updateCabin(
        { newCabinData: { ...data, image }, id: editId },

        {
          onSuccess: ({ id, ...newCabinData }) => reset(newCabinData),
        },
      );
    } else {
      // We can also place success handler on the mutate too
      createCabin(
        { ...data, image: data.image[0] },
        {
          onSuccess: () => {
            (reset(), handleClose?.());
          },
        },
      );
    }
  };
  const onError = (err) => {
    console.log(err);
  };
  const isWorking = isCreating || isUpdating;
  return (
    // if there is any onError while submitting the form
    // like required field are not filled, wrong values
    // then onError function will be called rather then
    /// onSubmit
    <Form
      onSubmit={handleSubmit(onSubmit, onError)}
      type={handleClose ? "modal" : "regular"}
    >
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input
          type="text"
          id="name"
          {...register("name", {
            required: "This field is required",
          })}
          disable={isWorking}
        />
      </FormRow>

      <FormRow label="Maximum capacity" error={errors?.max_capacity?.message}>
        <Input
          type="number"
          id="max_capacity"
          {...register("max_capacity", {
            required: "This field is required",
            min: {
              value: 1,
              message: "Capacity should be at least 1",
            },
          })}
          disable={isWorking}
        />
      </FormRow>

      <FormRow label="Regular price" error={errors?.regular_price?.message}>
        <Input
          type="number"
          id="regular_price"
          {...register("regular_price", {
            required: "This field is required",
          })}
          disable={isWorking}
        />
      </FormRow>

      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input
          type="number"
          id="discount"
          defaultValue={0}
          {...register("discount", {
            required: "This field is required",
            // if the conditon is false we are return the error message
            validate: (value) =>
              Number(value) <= Number(getValues().regular_price) ||
              "Discount should be less than regular price",
          })}
          disable={isWorking}
        />
      </FormRow>

      <FormRow
        label="Description for website"
        error={errors?.description?.message}
      >
        <Textarea
          id="description"
          {...register("description", {
            required: "This field is required",
          })}
          disable={isWorking}
        />
      </FormRow>

      <FormRow label="Cabin photo" error={errors?.image?.message}>
        <FileInput
          id="image"
          accept="image/*"
          {...register("image", {
            required: isEditSession ? false : "This field is required",
          })}
        />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button
          variation="secondary"
          type="reset"
          onClick={() => handleClose?.()}
        >
          Cancel
        </Button>
        <Button disable={isCreating}>
          {isEditSession ? "Update Cabin" : "Add New Cabin"}
        </Button>
      </FormRow>
    </Form>
  );
};

export default CreateCabinForm;
