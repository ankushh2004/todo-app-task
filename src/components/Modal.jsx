import { useEffect } from "react";
import {createPortal} from "react-dom";

const Modal = ({ isOpen, onClose, title, children }) => {
  
  return createPortal(
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl p-6 w-full max-w-md shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {title && <h3 className="text-xl font-semibold mb-4">{title}</h3>}
        {children}
      </div>
    </div>,
    document.body
  );
};
export default Modal;
