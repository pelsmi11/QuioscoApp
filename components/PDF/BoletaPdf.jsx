import useQuiosco from "../../hooks/useQuiosco";
import { formatearFecha, formatearDinero } from "../../helpers";

const Divisor = () => (
  <div className="my-4 border-t border-dashed border-stone-300" />
);

const BoletaPdf = () => {
  const { ordenGenerado } = useQuiosco();
  const { id, nombre, fecha, total, pedido } = ordenGenerado;

  return (
    <div className="mx-auto w-80 rounded-lg bg-white p-6 font-mono text-stone-800 shadow-lg">
      <div className="text-center">
        <p className="font-display text-3xl font-bold text-orange-600">
          ☕ Quiosco Café
        </p>
        <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-stone-400">
          Café de especialidad
        </p>
        <p className="mt-2 text-xs text-stone-500" suppressHydrationWarning>
          {formatearFecha(fecha)}
        </p>
      </div>

      <Divisor />

      <div className="text-xs">
        <div className="flex justify-between">
          <span className="text-stone-500">Orden</span>
          <span className="font-semibold">#{id}</span>
        </div>
        <div className="mt-1 flex justify-between">
          <span className="text-stone-500">Cliente</span>
          <span className="font-semibold">{nombre}</span>
        </div>
      </div>

      <Divisor />

      <div className="text-xs">
        {pedido?.map((producto) => (
          <div key={producto.id} className="mb-2 flex justify-between gap-3">
            <div>
              <p className="font-semibold">{producto?.nombre}</p>
              <p className="text-stone-400">
                {producto?.cantidad} x {formatearDinero(producto?.precio || 0)}
              </p>
            </div>
            <p className="whitespace-nowrap font-semibold">
              {formatearDinero(
                (producto?.cantidad || 0) * (producto?.precio || 0)
              )}
            </p>
          </div>
        ))}
      </div>

      <Divisor />

      <div className="flex justify-between text-base font-bold">
        <span>TOTAL</span>
        <span className="text-orange-600">{formatearDinero(total || 0)}</span>
      </div>

      <Divisor />

      <div className="text-center text-xs text-stone-500">
        <p className="font-semibold text-stone-700">¡Gracias por tu compra!</p>
        <p className="mt-1">Te esperamos pronto ☕</p>
        <p className="tracking-[0.35em] text-[10px]">
          {String(id ?? 0).padStart(6, "0")}
        </p>
      </div>
    </div>
  );
};

export default BoletaPdf;
