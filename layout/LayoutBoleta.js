import Head from "next/head";
import useQuiosco from "../hooks/useQuiosco";
import Modal from "../components/Modal";
import ModalProducto from "../components/ModalProducto";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Layout({ children, pagina }) {
  const { modal, handleChangeModal } = useQuiosco();
  return (
    <>
      <Head>
        <title>Café - {pagina}</title>
        <meta name="description" content="Quiosco Cafetería" />
      </Head>
      <div className="flex min-h-screen flex-col items-center bg-gradient-to-b from-amber-100 to-orange-200 p-5 md:p-10">
        {children}
      </div>

      <Modal isOpen={modal} onRequestClose={handleChangeModal}>
        {modal && <ModalProducto />}
      </Modal>
      <ToastContainer />
    </>
  );
}
