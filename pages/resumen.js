import Layout from "../layout/Layout";
import useQuiosco from "../hooks/useQuiosco";
import ResumenProducto from "../components/ResumenProducto";
import Avanzar from "../components/Avanzar";

export default function Resumen() {
  const { pedido } = useQuiosco();

  return (
    <Layout pagina="Resumen">
      <div className="flex items-center justify-between gap-10">
        <div>
          <h1 className="font-display text-4xl font-bold text-stone-800">
            Resumen
          </h1>
          <p className="my-6 text-xl text-stone-500">Revisa tu pedido</p>
        </div>
        <div className="shrink-0">
          <Avanzar />
        </div>
      </div>

      {pedido.length === 0 ? (
        <p className="mt-10 text-center text-2xl text-stone-500">
          No hay elementos en tu pedido
        </p>
      ) : (
        pedido.map((producto) => (
          <ResumenProducto producto={producto} key={producto.id} />
        ))
      )}
    </Layout>
  );
}
