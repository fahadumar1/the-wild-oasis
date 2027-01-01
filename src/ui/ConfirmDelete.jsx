import Button from "./Button";

function ConfirmDelete({ resourceName, onConfirm, disabled, handleClose }) {
  return (
    <div className="flex w-160 flex-col gap-[1.2rem]">
      <h3>Delete {resourceName}</h3>

      <p className="mb-[1.2rem] text-(--color-grey-500)">
        Are you sure you want to delete this {resourceName} permanently? This
        action cannot be undone.
      </p>

      <div className="flex justify-end gap-[1.2rem]">
        <Button variation="secondary" disabled={disabled} onClick={handleClose}>
          Cancel
        </Button>
        <Button variation="danger" disabled={disabled} onClick={onConfirm}>
          Delete
        </Button>
      </div>
    </div>
  );
}

export default ConfirmDelete;
