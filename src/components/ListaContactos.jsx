import { FaRegStar, FaStar, FaTrash } from "react-icons/fa";

function ListaContactos({ contactos = [], onEliminar, onCambiarFavorito }) {
  if (!contactos.length) {
    return <p className="text-muted mb-0">No hay contactos para mostrar.</p>;
  }

  return (
    <ul className="list-group">
      {contactos.map((contacto) => (
        <li
          key={contacto.id}
          className="list-group-item d-flex align-items-start justify-content-between gap-3"
        >
          <div className="d-flex align-items-start gap-3">
            <button
              type="button"
              className="btn btn-sm btn-light border"
              onClick={() => {
                if (onCambiarFavorito) {
                  onCambiarFavorito(contacto.id);
                }
              }}
              aria-label={
                contacto.favorito ? "Quitar de favoritos" : "Marcar como favorito"
              }
            >
              {contacto.favorito ? (
                <FaStar className="text-warning" />
              ) : (
                <FaRegStar />
              )}
            </button>
            <div>
              <div className="d-flex align-items-center gap-2">
                <strong>{contacto.nombre}</strong>
                {contacto.favorito && (
                  <span className="badge text-bg-warning">Favorito</span>
                )}
              </div>
              <div className="text-muted small">
                Descripcion: {contacto.descripcion}
              </div>
              <div className="text-muted small">Correo: {contacto.email}</div>
              <div className="text-muted small">
                Telefono: {contacto.telefono}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => {
              if (onEliminar) {
                onEliminar(contacto.id);
              }
            }}
          >
            <FaTrash />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ListaContactos;
