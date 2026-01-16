import { useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export default function ContactCard({ contact }) {
  const navigate = useNavigate();
  const { actions } = useGlobalReducer();

  const onDelete = async () => {
    if (window.confirm("Delete this contact?")) {
      await actions.deleteContact(contact.id);
    }
  };

  return (
    <div className="card mb-3 p-3">
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <h5 className="mb-1">{contact.name}</h5>

          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-geo-alt"></i>
            <span>{contact.address}</span>
          </div>

          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-telephone"></i>
            <span>{contact.phone}</span>
          </div>

          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-envelope"></i>
            <span>{contact.email}</span>
          </div>
        </div>

        <div className="d-flex gap-2">
          <button className="btn btn-outline-secondary btn-sm" onClick={() => navigate(`/edit/${contact.id}`)}>
            ✏️
          </button>
          <button className="btn btn-outline-danger btn-sm" onClick={onDelete}>
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}