import { createContext, useContext, useState } from "react";
import { HiEllipsisVertical } from "react-icons/hi2";
import { useOutsideClick } from "../hooks/useOutsideClick";

const TableActionsContext = createContext();
const TableActions = ({ children }) => {
  const [openActions, setOpenActions] = useState("");
  return (
    <TableActionsContext.Provider value={{ openActions, setOpenActions }}>
      {children}
    </TableActionsContext.Provider>
  );
};
const ToggleBtn = ({ opens }) => {
  const { setOpenActions } = useContext(TableActionsContext);
  const handleToggle = () => {
    setOpenActions(opens);
  };
  return (
    <button
      type="button"
      className="translate-x-[0.8rem] rounded-sm border-none bg-transparent p-[0.4rem] transition-all duration-200 hover:bg-gray-100 [&_svg]:h-[2.4rem] [&_svg]:w-[2.4rem] [&_svg]:text-gray-700"
      onClick={() => handleToggle()}
    >
      <HiEllipsisVertical />
    </button>
  );
};
const ButtonList = ({ children, name }) => {
  const { openActions, setOpenActions } = useContext(TableActionsContext);
  const { ref } = useOutsideClick(() => setOpenActions(""));
  if (name !== openActions) return null;
  return (
    <ul
      className="absolute top-19 z-50 rounded-md bg-white shadow-md"
      ref={ref}
    >
      {children}
    </ul>
  );
};
const ActionButtons = ({ children, color = "text-gray-700", ...props }) => {
  return (
    <button
      className={`flex w-full items-center justify-center gap-2 border-none bg-transparent px-6 py-3 text-left text-sm transition-all duration-200 hover:bg-gray-50 [&_svg]:transition-all [&_svg]:duration-300 ${color}`}
      {...props}
    >
      {children}
    </button>
  );
};

TableActions.ToggleBtn = ToggleBtn;
TableActions.ButtonList = ButtonList;
TableActions.ActionButtons = ActionButtons;
export default TableActions;
