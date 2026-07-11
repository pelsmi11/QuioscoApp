import Image from "next/image";
import { formatearDinero } from "../helpers";
import useQuiosco from "../hooks/useQuiosco";

const ResumenProducto = ({ producto }) => {
  const { handleEditarCantidades, handleEliminarProducto } = useQuiosco();

  return (
    <div className="mb-4 flex flex-col items-center gap-6 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm md:flex-row md:gap-10">
      <div className="w-32 shrink-0">
        <Image
          width={300}
          height={400}
          alt={`Producto ${producto.nombre}`}
          src={`/assets/img/${producto.imagen}.jpg`}
          className="h-32 w-32 rounded-xl object-cover"
        />
      </div>
      <div className="flex-1 text-center md:text-left">
        <p className="font-display text-2xl font-semibold text-stone-800">
          {producto.nombre}
        </p>
        <p className="mt-2 text-lg font-semibold text-stone-600">
          Cantidad: {producto.cantidad}
        </p>
        <p className="mt-1 text-lg font-bold text-orange-600">
          Precio: {formatearDinero(producto.precio)}
        </p>
        <p className="mt-2 text-sm text-stone-500">
          Subtotal: {formatearDinero(producto.precio * producto.cantidad)}
        </p>
      </div>
      <div className="flex w-full flex-col gap-3 md:w-auto">
        <button
          className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-2 font-bold uppercase text-white shadow-sm transition-colors hover:bg-amber-600"
          type="button"
          onClick={() => handleEditarCantidades(producto.id)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
          </svg>
          Editar
        </button>
        <button
          className="flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2 font-bold uppercase text-white shadow-sm transition-colors hover:bg-rose-700"
          type="button"
          onClick={() => handleEliminarProducto(producto.id)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default ResumenProducto;
