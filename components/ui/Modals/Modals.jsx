"use client";
import { useEffect, useRef } from "react";

const Modal = ({ isOpen, setIsOpen, children }) => {
  const modalRef = useRef(null);

  // Show/hide modal based on `isOpen` prop
  useEffect(() => {
    const dialog = modalRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
    } else {
      dialog.close();
    }

    const handleClose = () => setIsOpen(false);
    dialog.addEventListener("close", handleClose);

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [isOpen, setIsOpen]);

  return (
    <>
      <dialog ref={modalRef} className="modal">
        <div className="modal-box relative">
          <form method="dialog">
            <button
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 font-bold text-2xl text-red-600"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </form>
          {children}
        </div>
      </dialog>
    </>
  );
};

export default Modal;
