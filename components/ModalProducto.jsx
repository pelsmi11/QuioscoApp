import { useState } from "react";
import Image from "next/image";
import useQuiosco from "../hooks/useQuiosco";
import { formatearDinero } from "../helpers";

const ModalProducto = () => {
  const { producto, handleChangeModal, handleAgregarPedido, pedido } =
    useQuiosco();

  // Estado derivado del pedido: si el producto ya está, arrancamos en modo edición.
  const productoEnPedido = pedido.find((p) => p.id === producto.id);
  const edicion = Boolean(productoEnPedido);
  const [cantidad, setCantidad] = useState(productoEnPedido?.cantidad ?? 1);

  return (
    <div className="md:flex gap-10">
      <div className="md:w-1/3 ">
        <Image
          width={300}
          height={400}
          alt={`imagen producto ${producto.nombre}`}
          src={`/assets/img/${producto.imagen}.jpg`}
          className="max-w-full h-auto rounded-xl"
        />
      </div>
      <div className="md:w-2/3 ">
        <div className="flex justify-end">
          <button onClick={handleChangeModal}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
        <h1 className="font-display text-3xl font-semibold mt-5 text-stone-800">
          {producto.nombre}
        </h1>
        <p className="mt-5 font-bold text-5xl text-orange-600">
          {formatearDinero(producto.precio)}
        </p>
        <div className="flex gap-4 mt-5">
          <div className="h-7 w-7 flex flex-row items-center ">
            {cantidad > 1 && (
              <button
                type="button"
                aria-label="Disminuir cantidad"
                onClick={() => {
                  if (cantidad <= 1) return;
                  setCantidad(cantidad - 1);
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </button>
            )}
          </div>
          <div className="h-7 w-7  flex flex-row items-center justify-center ">
            <p className="text-3xl ">{cantidad}</p>
          </div>
          <div className="h-7 w-7 flex flex-row items-center ">
            {cantidad < 5 && (
              <button
                type="button"
                aria-label="Aumentar cantidad"
                onClick={() => {
                  if (cantidad >= 5) return;
                  setCantidad(cantidad + 1);
                }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
        <button
          type="button"
          className="mt-6 rounded-xl bg-orange-600 px-6 py-3 font-bold uppercase tracking-wide text-white transition-colors hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          onClick={() => handleAgregarPedido({ ...producto, cantidad })}
        >
          {edicion ? "Guardar Cambios" : "Añadir al Pedido"}
        </button>
      </div>
    </div>
  );
};

export default ModalProducto;
