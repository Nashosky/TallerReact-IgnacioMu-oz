import React, { useState, useEffect } from "react";
import FormularioContacto from "./components/FormularioContacto.jsx";
import ListaContactos from "./components/ListaContactos.jsx";
import FiltroBusqueda from "./components/FiltroBusqueda.jsx";

function App() {
  const [contactos, setContactos] = useState(() => {
    const guardados = localStorage.getItem("contactos");
    return guardados ? JSON.parse(guardados) : [];
  });
  const [filtro, setFiltro] = useState("");

  useEffect(() => {
    localStorage.setItem("contactos", JSON.stringify(contactos));
  }, [contactos]);

  const agregarContacto = (nuevo) => {
    setContactos((anteriores) => [...anteriores, nuevo]);
  };

  const eliminarContacto = (id) => {
    setContactos((anteriores) => anteriores.filter((c) => c.id !== id));
  };

  const cambiarFavorito = (id) => {
    setContactos((anteriores) =>
      anteriores.map((c) =>
        c.id === id ? { ...c, favorito: !c.favorito } : c
      )
    );
  };

  const contactosFiltrados = contactos.filter((c) => {
    const texto = filtro.toLowerCase();
    return (
      c.descripcion.toLowerCase().includes(texto) ||
      c.nombre.toLowerCase().includes(texto) ||
      c.email.toLowerCase().includes(texto) ||
      c.telefono.includes(texto)
    );
  });

  return (
    <div className="container my-4">
      <h1 className="text-center mb-4">Directorio de Contactos</h1>
      <div className="row">
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Agregar contacto</h5>
              <FormularioContacto onAgregarContacto={agregarContacto} />
            </div>
          </div>
        </div>
        <div className="col-md-8">
          <div className="card shadow-sm mb-3">
            <div className="card-body">
              <h5 className="card-title">Buscar contacto</h5>
              <FiltroBusqueda filtro={filtro} setFiltro={setFiltro} />
            </div>
          </div>
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">Lista de contactos</h5>
              <ListaContactos
                contactos={contactosFiltrados}
                onEliminar={eliminarContacto}
                onCambiarFavorito={cambiarFavorito}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
