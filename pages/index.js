import Layout from "../layout/Layout";
import useQuiosco from "../hooks/useQuiosco";
import Avanzar from "../components/Avanzar";
import Producto from "../components/Producto";

export default function Home() {
  const { categoriaActual } = useQuiosco();
  return (
    <div>
      <Layout pagina={`Menú ${categoriaActual?.nombre || ""}`}>
        <div className="flex items-center justify-between gap-10">
          <div>
            <h1 className="font-display text-4xl font-bold text-stone-800">
              {categoriaActual?.nombre}
            </h1>
            <p className="my-6 text-xl text-stone-500">
              Elige y personaliza tu pedido a continuación
            </p>
          </div>
          <div className="shrink-0">
            <Avanzar />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {categoriaActual?.productos?.map((producto) => (
            <Producto key={producto.id} producto={producto} />
          ))}
        </div>
      </Layout>
    </div>
  );
}
