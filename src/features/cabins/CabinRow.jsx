import { HiSquare2Stack, HiPencil, HiTrash } from "react-icons/hi2";
import { formatCurrency } from "../../utils/helpers";
import CreateCabinFrom from "./CreateCabinForm";
import { useDeleteCabin } from "./useDeleteCabin";
import { useCreateCabin } from "./useCreateCabin";
import Modal from "../../ui/Modal";
import ConfirmDelete from "../../ui/ConfirmDelete";
import Table from "../../ui/Table";
import TableActions from "../../ui/TableActions";
const CabinRow = ({ cabin }) => {
  const { isDeleting, deleteCabin } = useDeleteCabin();
  const {
    id: cabinId,
    name,
    image,
    max_capacity: capacity,
    regular_price: price,
    discount,
    description,
  } = cabin;
  const { isCreating, createCabin } = useCreateCabin();
  const isWorking = isDeleting || isCreating;
  const duplicateCabin = () => {
    createCabin({
      name: ` Copy of ${cabin.name}`,
      description,
      regular_price: price,
      max_capacity: capacity,
      discount,
      image,
    });
  };
  return (
    <Table.Row>
      <div className="text-base font-semibold text-gray-600">{name}</div>
      <img
        src={image}
        className="block aspect-3/2 w-24 object-cover object-center"
      />

      <div className="text-base">Fits up to {capacity} guests</div>
      <div className="text-base font-semibold">{formatCurrency(price)}</div>
      {discount ? (
        <div className="text-base font-medium text-green-700">
          {formatCurrency(discount)}
        </div>
      ) : (
        "-"
      )}
      <div className="flex justify-end gap-1.5">
        <Modal>
          <TableActions>
            <TableActions.ToggleBtn opens={cabinId} />

            <TableActions.ButtonList name={cabinId}>
              <TableActions.ActionButtons
                onClick={() => duplicateCabin()}
                disabled={isWorking}
              >
                <HiSquare2Stack />
                Duplicate
              </TableActions.ActionButtons>
              <Modal.Open opens="edit-cabin">
                <TableActions.ActionButtons color="text-green-500">
                  {" "}
                  <HiPencil />
                  Edit
                </TableActions.ActionButtons>
              </Modal.Open>
              <Modal.Open opens="delete-cabin">
                <TableActions.ActionButtons color="text-red-500">
                  <HiTrash />
                  Delete
                </TableActions.ActionButtons>
              </Modal.Open>
            </TableActions.ButtonList>
          </TableActions>

          <Modal.Window name="delete-cabin">
            <ConfirmDelete
              resourceName="cabin"
              onConfirm={() => deleteCabin(cabinId)}
              disabled={isWorking}
            />
          </Modal.Window>
          <Modal.Window name="edit-cabin">
            <CreateCabinFrom cabinToEdit={cabin} />
          </Modal.Window>
        </Modal>
      </div>
    </Table.Row>
  );
};

export default CabinRow;
