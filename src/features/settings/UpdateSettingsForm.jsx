import { useSetting } from "./useSettings";
import Form from "../../ui/Form";
import FormRow from "../../ui/FormRow";
import Input from "../../ui/Input";
import Spinner from "../../ui/Spinner";
import { useForm } from "react-hook-form";
import Button from "../../ui/Button";
import { useUpdateSetting } from "./useUpdateSetting";

const UpdateSettingsForm = () => {
  const { isLoading, settings } = useSetting();
  const { register, handleSubmit, formState, getValues } = useForm();
  const { isUpdating, updateSetting } = useUpdateSetting();
  const { errors } = formState;
  console.log(errors);
  const isWorking = isLoading || isUpdating;
  if (isWorking) return <Spinner />;
  if (!settings) return;
  const {
    min_booking_length: miBookingL,
    max_booking_length: mxBookingL,
    max_guest_per_booking: mxGuestPerB,
    breakfast_price: BreakfastPrice,
  } = settings;

  const onSubmission = (newSettings) => {
    updateSetting(newSettings);
  };
  const onError = () => {};
  return (
    <Form onSubmit={handleSubmit(onSubmission, onError)}>
      <FormRow
        label="Minimum nights/booking"
        error={errors?.min_booking_length?.message}
      >
        <Input
          type="number"
          id="min-nights"
          disable={isLoading}
          defaultValue={miBookingL}
          {...register("min_booking_length", {
            required: "This field is required",
            min: {
              value: 1,
              message: "Please enter a value greater than 0",
            },
          })}
        />
      </FormRow>
      <FormRow
        label="Maximum nights/booking"
        error={errors?.max_booking_length?.message}
      >
        <Input
          type="number"
          id="max-nights"
          disable={isLoading}
          defaultValue={mxBookingL}
          {...register("max_booking_length", {
            required: "This field is required",
            min: {
              value: 1,
              message: "Please enter a value greater than 0",
            },
            validate: (value) =>
              Number(value) >= Number(getValues().min_booking_length) ||
              "Max nights can't be less than min nights",
          })}
        />
      </FormRow>
      <FormRow
        label="Maximum guests/booking"
        error={errors?.max_guest_per_booking?.message}
      >
        <Input
          type="number"
          id="max-guests"
          disable={isLoading}
          defaultValue={mxGuestPerB}
          {...register("max_guest_per_booking", {
            required: "This field is required",
            min: {
              value: 1,
              message: "Please enter a value greater than 0",
            },
          })}
        />
      </FormRow>
      <FormRow label="Breakfast price" error={errors?.breakfast_price?.message}>
        <Input
          type="number"
          id="breakfast-price"
          defaultValue={BreakfastPrice}
          {...register("breakfast_price", {
            required: "This field is required",
            min: {
              value: 1,
              message: "Please enter a value greater than 0",
            },
          })}
        />
      </FormRow>
      <Button variations="primary" sizes="medium" className="mt-2 w-full">
        Update Settings
      </Button>
    </Form>
  );
};

export default UpdateSettingsForm;
