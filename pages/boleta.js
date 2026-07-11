import LayoutBoleta from "../layout/LayoutBoleta";
import BoletaPdf from "../components/PDF/BoletaPdf";
import { useRef } from "react";
import useQuiosco from "../hooks/useQuiosco";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";
import { useRouter } from "next/router";

export default function Boleta() {
  const { ordenGenerado, setOrdenGenerado } = useQuiosco();
  const componentRef = useRef();

  const router = useRouter();

  const { id } = ordenGenerado;

  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    documentTitle: `Orden_${id}`,
    pageStyle:
      "@page { size: auto; margin: 16mm; } body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }",
    onAfterPrint: () => toast.success("🚀 PDF Generado"),
    onPrintError: () => toast.error("💥 Error PDF"),
  });

  const handleReturn = () => {
    setOrdenGenerado({});
    router.push("/");
  };

  if (!id) {
    return (
      <LayoutBoleta pagina="Boleta">
        <div className="text-center">
          <h1 className="text-4xl font-black">No hay ninguna orden</h1>
          <p className="text-2xl my-5">Realiza un pedido para ver tu boleta.</p>
          <button
            className="bg-amber-500 hover:bg-amber-600 px-5 py-2 text-white rounded-md font-bold uppercase shadow-md"
            type="button"
            onClick={handleReturn}
          >
            Volver al menú
          </button>
        </div>
      </LayoutBoleta>
    );
  }

  return (
    <LayoutBoleta pagina="Boleta">
      <div className="flex gap-10 items-center justify-between">
        <div>
          <h1 className="font-display text-4xl font-bold text-center text-stone-800">
            ¡Genial! Tu orden es la No. {id}
          </h1>
          <p className="text-2xl my-5 text-center text-stone-500">
            Ve con tu orden al final de la barra
          </p>
          <div className="flex gap-5 ">
            <button
              className="bg-orange-600 hover:bg-orange-700 transition-colors flex gap-2 px-5 py-2 text-white text-center rounded-xl font-bold uppercase shadow-md w-full items-center justify-center "
              type="button"
              onClick={() => handlePrint()}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5 4v3H4a2 2 0 00-2 2v3a2 2 0 002 2h1v2a2 2 0 002 2h6a2 2 0 002-2v-2h1a2 2 0 002-2V9a2 2 0 00-2-2h-1V4a2 2 0 00-2-2H7a2 2 0 00-2 2zm8 0H7v3h6V4zm0 8H7v4h6v-4z"
                  clipRule="evenodd"
                />
              </svg>
              IMPRIMIR
            </button>
            <button
              className="bg-stone-700 hover:bg-stone-800 transition-colors flex gap-2 px-5 py-2 text-white text-center rounded-xl font-bold uppercase shadow-md w-full items-center justify-center "
              type="button"
              onClick={() => handleReturn()}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              Regresar
            </button>
          </div>
        </div>
      </div>
      <div ref={componentRef} className="flex justify-center py-10 print:py-0">
        <BoletaPdf />
      </div>
    </LayoutBoleta>
  );
}
