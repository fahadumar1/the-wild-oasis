import { createPortal } from "react-dom";
import { HiXMark } from "react-icons/hi2";
// createPortal: is a feature that allow to render outside the parent dom structure while still keeping the element in the original position in the component tree.
const Modal = ({ children, onClose }) => {
  return createPortal(
    <div className="fixed top-0 left-0 z-1000 h-screen w-full bg-[var(--backdrop-color)] backdrop-blur-xs transition-all duration-500">
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white px-16 py-[3.2rem] shadow-lg transition-all duration-500">
        <button
          type="button"
          onClick={onClose}
          className="hover:bg-grey-100 [&_svg]:text-grey-500 absolute top-[1.2rem] right-[1.9rem] translate-x-[0.8rem] rounded-sm border-none bg-transparent p-[0.4rem] transition-all duration-200 [&_svg]:h-[2.4rem] [&_svg]:w-[2.4rem]"
        >
          <HiXMark />
        </button>

        {children}
      </div>
    </div>,
    document.body,
    // document.querySelector("")
  );
};

export default Modal;
