import { cloneElement, createContext, useContext, useState } from "react";
import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
import { useOutsideClick } from "../hooks/useOutsideClick";
// createPortal: is a feature that allow to render outside the parent dom structure while still keeping the element in the original position in the component tree.

// 1. Create the Context API
const ModalContext = createContext();
const Modal = ({ children }) => {
  const [openName, setOpenName] = useState("");
  const handleClose = () => {
    setOpenName("");
  };
  return (
    <ModalContext.Provider value={{ openName, handleClose, setOpenName }}>
      {children}
    </ModalContext.Provider>
  );
};
// cloneElement lets you create a new React element using another element as a starting point with additional function like props, ...childern.
const Open = ({ children, opens: OpenWindowName }) => {
  const { setOpenName } = useContext(ModalContext);
  return cloneElement(children, { onClick: () => setOpenName(OpenWindowName) });
};
const Window = ({ children, name }) => {
  const { openName, handleClose } = useContext(ModalContext);
  const { ref } = useOutsideClick(handleClose);
  if (openName !== name) return null;
  return createPortal(
    <div className="fixed top-0 left-0 z-1000 h-screen w-full bg-(--backdrop-color) backdrop-blur-xs transition-all duration-500">
      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white px-16 py-[3.2rem] shadow-lg transition-all duration-500"
        ref={ref}
      >
        <button
          type="button"
          className="hover:bg-grey-100 [&_svg]:text-grey-500 absolute top-[1.2rem] right-[1.9rem] translate-x-[0.8rem] rounded-sm border-none bg-transparent p-[0.4rem] transition-all duration-200 [&_svg]:h-[2.4rem] [&_svg]:w-[2.4rem]"
          onClick={() => handleClose()}
        >
          <HiXMark />
        </button>

        {cloneElement(children, { handleClose })}
      </div>
    </div>,
    document.body,
    // document.querySelector("")
  );
};

Modal.Open = Open;
Modal.Window = Window;

export default Modal;
