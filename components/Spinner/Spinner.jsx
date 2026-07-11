const Spinner = () => {
  return (
    <div
      className="flex items-center justify-center w-full py-40"
      role="status"
      aria-label="Cargando"
    >
      <div className="h-12 w-12 rounded-full border-4 border-stone-200 border-t-orange-500 animate-spin" />
    </div>
  );
};

export default Spinner;
