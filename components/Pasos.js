import { useRouter } from "next/router";

const pasos = [
  { paso: 1, nombre: "Menú", url: "/" },
  { paso: 2, nombre: "Resumen", url: "/resumen" },
  { paso: 3, nombre: "Datos y Total", url: "/total" },
];

const Pasos = () => {
  const router = useRouter();
  const pasoActual =
    pasos.find((paso) => paso.url === router.pathname)?.paso ?? 1;
  const progreso = ((pasoActual - 1) / (pasos.length - 1)) * 100;

  return (
    <div className="mb-10">
      <div className="mb-4 flex justify-between">
        {pasos.map((paso) => {
          const activo = paso.paso <= pasoActual;
          return (
            <button
              key={paso.paso}
              type="button"
              onClick={() => router.push(paso.url)}
              className={`text-lg font-bold transition-colors md:text-2xl ${
                activo ? "text-orange-600" : "text-stone-400"
              }`}
            >
              {paso.nombre}
            </button>
          );
        })}
      </div>
      <div className="h-2 rounded-full bg-stone-200">
        <div
          className="h-2 rounded-full bg-orange-500 transition-all duration-300"
          style={{ width: `${progreso}%` }}
        />
      </div>
    </div>
  );
};

export default Pasos;
