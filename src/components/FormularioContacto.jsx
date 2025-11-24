import { useState } from "react";

const formularioVacio = {
  descripcion: "",
  nombre: "",
  email: "",
  telefono: "",
  favorito: false,
};

function FormularioContacto({ onAgregarContacto }) {
  const [formulario, setFormulario] = useState(formularioVacio);
  const [error, setError] = useState("");

  const cambiarCampo = (evento) => {
    const { name, value, type, checked } = evento.target;
    const valor = name === "telefono"
      ? value.replace(/[^0-9]/g, "").slice(0, 9)
      : value;
    setFormulario((anterior) => ({
      ...anterior,
      [name]: type === "checkbox" ? checked : valor,
    }));
  };

  const enviarFormulario = (evento) => {
    evento.preventDefault();
    if (
      !formulario.descripcion.trim() ||
      !formulario.nombre.trim() ||
      !formulario.email.trim() ||
      !formulario.telefono.trim()
    ) {
      setError("Completa descripcion, nombre, email y telefono.");
      return;
    }

    if (formulario.telefono.length !== 9) {
      setError("Ingresa un telefono de 9 digitos.");
      return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      formulario.email.trim()
    );
    if (!emailValido) {
      setError("Ingresa un email valido.");
      return;
    }

    const nuevoContacto = {
      ...formulario,
      id:
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      nombre: formulario.nombre.trim(),
      email: formulario.email.trim(),
      telefono: formulario.telefono.trim(),
    };

    if (onAgregarContacto) {
      onAgregarContacto(nuevoContacto);
    }

    setFormulario(formularioVacio);
    setError("");
  };

  return (
    <form onSubmit={enviarFormulario} className="d-flex flex-column gap-3">
      <div className="form-floating">
        <input
          type="text"
          id="descripcion"
          name="descripcion"
          className="form-control"
          placeholder="Descripcion"
          value={formulario.descripcion}
          onChange={cambiarCampo}
          required
        />
        <label htmlFor="descripcion">Descripcion</label>
      </div>

      <div className="form-floating">
        <input
          type="text"
          id="nombre"
          name="nombre"
          className="form-control"
          placeholder="Nombre completo"
          value={formulario.nombre}
          onChange={cambiarCampo}
          required
        />
        <label htmlFor="nombre">Nombre</label>
      </div>

      <div className="form-floating">
        <input
          type="email"
          id="email"
          name="email"
          className="form-control"
          placeholder="correo@ejemplo.com"
          value={formulario.email}
          onChange={cambiarCampo}
          required
        />
        <label htmlFor="email">Correo electronico</label>
      </div>

      <div className="form-floating">
        <input
          type="tel"
          id="telefono"
          name="telefono"
          className="form-control"
          placeholder="555-123-4567"
          value={formulario.telefono}
          onChange={cambiarCampo}
          required
        />
        <label htmlFor="telefono">Telefono</label>
      </div>

      <div className="form-check">
        <input
          className="form-check-input"
          type="checkbox"
          id="favorito"
          name="favorito"
          checked={formulario.favorito}
          onChange={cambiarCampo}
        />
        <label className="form-check-label" htmlFor="favorito">
          Marcar como favorito
        </label>
      </div>

      {error && <div className="alert alert-warning mb-0">{error}</div>}

      <button type="submit" className="btn btn-primary w-100">
        Guardar contacto
      </button>
    </form>
  );
}

export default FormularioContacto;
