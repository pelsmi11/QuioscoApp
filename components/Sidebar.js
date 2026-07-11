import Image from "next/image";
import useQuiosco from "../hooks/useQuiosco";
import Categoria from "../components/Categoria";

const Sidebar = () => {
  const { categorias } = useQuiosco();
  return (
    <div className="bg-white md:h-screen md:border-r md:border-stone-200">
      <div className="p-6">
        <Image
          width={300}
          height={100}
          src="/assets/img/logo.svg"
          alt="Logotipo del quiosco"
          className="mx-auto h-auto w-44 md:mx-0"
        />
      </div>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-3 md:mt-4 md:h-[calc(100vh-9rem)] md:flex-col md:gap-0 md:overflow-x-visible md:overflow-y-auto md:px-0 md:pb-0">
        {categorias.map((categoria) => (
          <Categoria categoria={categoria} key={categoria.id} />
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
