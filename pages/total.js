import { useState } from "react";
import Layout from "../layout/Layout";
import Avanzar from "../components/Avanzar";
import useQuiosco from "../hooks/useQuiosco";
import SpinnerButton from "../components/Spinner/SpinnerButton";
import { formatearDinero } from "../helpers";

export default function Total() {
  const [loading, setLoading] = useState(false);
  const { pedido, nombre, setNombre, colocarOrden, total } = useQuiosco();

  const pedidoInvalido = pedido.length === 0 || nombre.trim().length < 3;

  const insertarOrden = async (e) => {
    e.preventDefault();
    setLoading(true);
    await colocarOrden();
    setLoading(false);
  };

  return (
    <Layout pagina="Total y Confirmar Pedido">
      <div className="flex items-center justify-between gap-10">
        <div>
          <h1 className="font-display text-4xl font-bold text-stone-800">
            Total y Confirmar Pedido
          </h1>
          <p className="my-6 text-xl text-stone-500">
            Confirma tu pedido a continuación
          </p>
        </div>
        <div className="shrink-0">
          <Avanzar />
        </div>
      </div>

      <form onSubmit={insertarOrden} className="mt-4">
        <div>
          <label
            htmlFor="nombre"
            className="block text-lg font-bold uppercase text-stone-700"
          >
            Nombre
          </label>
          <input
            id="nombre"
            type="text"
            placeholder="Tu nombre"
            className="mt-3 w-full rounded-xl border border-stone-300 bg-white p-3 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 lg:w-1/3"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>
        <div className="mt-10">
          <p className="text-2xl text-stone-700">
            Total a pagar:{" "}
            <span className="font-bold text-orange-600">
              {formatearDinero(total)}
            </span>
          </p>
        </div>
        <div className="mt-6">
          <button
            type="submit"
            className={`${
              pedidoInvalido
                ? "cursor-not-allowed bg-orange-300"
                : "bg-orange-600 hover:bg-orange-700"
            } w-full rounded-xl px-6 py-3 text-center font-bold uppercase tracking-wide text-white transition-colors lg:w-auto`}
            disabled={pedidoInvalido}
          >
            {loading ? <SpinnerButton /> : "Confirmar Pedido"}
          </button>
        </div>
      </form>
    </Layout>
  );
}
