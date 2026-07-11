import { useEffect, useRef } from "react";

// Modal accesible sobre <dialog> nativo: gestiona foco, Esc y backdrop sin dependencias.
const Modal = ({ isOpen, onRequestClose, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      onCancel={onRequestClose}
      onClick={(e) => {
        if (e.target === ref.current) onRequestClose();
      }}
      className="m-auto w-[92vw] max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl backdrop:bg-black/50 sm:p-8"
    >
      {children}
    </dialog>
  );
};

export default Modal;
