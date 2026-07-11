import Head from "next/head";
import Sidebar from "../components/Sidebar";
import Spinner from "../components/Spinner/Spinner";
import useQuiosco from "../hooks/useQuiosco";
import Modal from "../components/Modal";
import ModalProducto from "../components/ModalProducto";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Pasos from "../components/Pasos";

export default function Layout({ children, pagina }) {
  const { cargandoCategorias, modal, handleChangeModal } = useQuiosco();
  return (
    <>
      <Head>
        <title>Café - {pagina}</title>
        <meta name="description" content="Quiosco Cafetería" />
      </Head>
      <div className="md:flex">
        {cargandoCategorias ? (
          <Spinner />
        ) : (
          <>
            <aside className="md:w-4/12 xl:w-1/4 2xl:w-1/5 ">
              <Sidebar />
            </aside>
            <main className="md:w-8/12 xl:w-3/4 2xl:w-4/5 md:h-screen md:overflow-y-auto">
              <div className="p-10 ">
                <Pasos />
                {children}
              </div>
            </main>
          </>
        )}
      </div>

      <Modal isOpen={modal} onRequestClose={handleChangeModal}>
        {modal && <ModalProducto />}
      </Modal>
      <ToastContainer />
    </>
  );
}
