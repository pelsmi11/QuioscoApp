import Image from "next/image";
import useQuiosco from "../hooks/useQuiosco";

const Categoria = ({ categoria }) => {
  const { categoriaActual, handleClickCategoria } = useQuiosco();
  const { nombre, icono, id } = categoria;
  const activa = categoriaActual?.id === id;

  return (
    <button
      type="button"
      onClick={() => handleClickCategoria(id)}
      className={`${
        activa
          ? "bg-orange-500 text-white shadow-sm"
          : "bg-white text-stone-700 hover:bg-amber-100"
      } flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full px-5 py-3 text-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-orange-500 md:w-full md:rounded-none md:px-6 md:py-4 md:text-xl`}
    >
      <Image
        width={40}
        height={40}
        src={`/assets/img/icono_${icono}.svg`}
        alt={`Icono ${nombre}`}
        className={`h-9 w-9 ${activa ? "brightness-0 invert" : ""}`}
      />
      {nombre}
    </button>
  );
};

export default Categoria;
