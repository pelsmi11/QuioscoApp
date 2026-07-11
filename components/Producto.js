import Image from "next/image";
import { formatearDinero } from "../helpers";
import useQuiosco from "../hooks/useQuiosco";

const Producto = ({ producto }) => {
  const { handleSetProducto, handleChangeModal } = useQuiosco();
  const { nombre, imagen, precio } = producto;
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <Image
        src={`/assets/img/${imagen}.jpg`}
        alt={`Platillo ${nombre}`}
        width={400}
        height={500}
        className="h-52 w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl font-semibold text-stone-800">
          {nombre}
        </h3>
        <p className="mt-1 text-3xl font-bold text-orange-600">
          {formatearDinero(precio)}
        </p>
        <button
          type="button"
          className="mt-5 w-full rounded-xl bg-orange-600 p-3 font-bold uppercase tracking-wide text-white transition-colors hover:bg-orange-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          onClick={() => {
            handleChangeModal();
            handleSetProducto(producto);
          }}
        >
          Agregar
        </button>
      </div>
    </div>
  );
};

export default Producto;
