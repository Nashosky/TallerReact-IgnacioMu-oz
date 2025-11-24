function FiltroBusqueda({ filtro, setFiltro }) {
  return (
    <input
      type="search"
      className="form-control"
      placeholder="Filtra por nombre, correo o telefono"
      value={filtro}
      onChange={(evento) => setFiltro(evento.target.value)}
    />
  );
}

export default FiltroBusqueda;
