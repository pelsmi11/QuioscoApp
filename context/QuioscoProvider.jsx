import { useState, useEffect, createContext } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/router";

const QuioscoContext = createContext();

const QuioscoProvider = ({ children }) => {
  const [categorias, setCategorias] = useState([]);
  const [categoriaActual, setCategoriaActual] = useState({});
  const [producto, setProducto] = useState({});
  const [modal, setModal] = useState(false);
  const [cargandoCategorias, setCargandoCategorias] = useState(true);
  const [pedido, setPedido] = useState([]);
  const [nombre, setNombre] = useState("");
  const [ordenGenerado, setOrdenGenerado] = useState({});

  const router = useRouter();

  // El total es estado derivado del pedido: se calcula en render, no se guarda.
  const total = pedido.reduce(
    (suma, producto) => producto.precio * producto.cantidad + suma,
    0
  );

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/categorias");
      const data = await res.json();
      setCategorias(data);
      setCategoriaActual(data[0] ?? {});
      setCargandoCategorias(false);
    })();
  }, []);

  const handleClickCategoria = (id) => {
    const categoria = categorias.filter((categori) => categori.id === id);
    setCategoriaActual(categoria[0]);
    router.push("/");
  };

  const handleSetProducto = (producto) => {
    setProducto(producto);
  };

  const handleChangeModal = () => {
    setModal(!modal);
  };

  const handleAgregarPedido = ({ categoriaId, ...producto }) => {
    if (pedido.some((productoState) => productoState.id === producto.id)) {
      //Actualizar la cantidad
      const pedidoActualizado = pedido.map((productoState) =>
        productoState.id === producto.id ? producto : productoState
      );
      setPedido(pedidoActualizado);
      toast.success("👌 Guardado Correctamente!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    } else {
      setPedido([...pedido, producto]);
      toast.success("🙌 Agregando al Pedido!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
    }
    setModal(!modal);
    router.push("/resumen");
  };

  const handleEditarCantidades = (id) => {
    const productoActualizar = pedido.filter((producto) => producto.id === id);
    setProducto(productoActualizar[0]);

    setModal(!modal);
  };

  const handleEliminarProducto = (id) => {
    const pedidoActualizado = pedido.filter((producto) => producto.id !== id);
    setPedido(pedidoActualizado);
  };

  const colocarOrden = async () => {
    try {
      const res = await fetch("/api/ordenes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pedido,
          nombre: nombre.trim(),
          total,
          fecha: new Date().toISOString(),
        }),
      });
      const data = await res.json();
      setOrdenGenerado(data);

      // Resetear la aplicación
      resetPedido();

      toast.success("Pedido Realizado Correctamente");
      setTimeout(() => {
        router.push("/boleta");
      }, 3000);
    } catch (error) {
      console.error(error);
    }
  };

  const resetPedido = () => {
    setCategoriaActual(categorias[0] ?? {});
    setPedido([]);
    setNombre("");
  };

  return (
    <QuioscoContext.Provider
      value={{
        categorias,
        cargandoCategorias,
        categoriaActual,
        producto,
        modal,
        pedido,
        nombre,
        total,
        ordenGenerado,
        handleClickCategoria,
        handleSetProducto,
        handleChangeModal,
        handleAgregarPedido,
        handleEditarCantidades,
        handleEliminarProducto,
        setNombre,
        setOrdenGenerado,
        colocarOrden,
      }}
    >
      {children}
    </QuioscoContext.Provider>
  );
};

export { QuioscoProvider };

export default QuioscoContext;
