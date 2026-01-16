import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import ContactCard from "../components/ContactCard";

export default function Contacts() {
  const { store, actions } = useGlobalReducer();

  useEffect(() => {
    actions.loadContacts();
  }, []);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="m-0">Contacts</h2>
        <Link className="btn btn-success" to="/add">Add a new contact</Link>
      </div>

      {store.loading && <p>Loading...</p>}
      {store.error && <p className="text-danger">{store.error}</p>}

      {!store.loading && store.contacts.length === 0 && <p>No contacts yet.</p>}

      {store.contacts.map((c) => (
        <ContactCard key={c.id} contact={c} />
      ))}
    </div>
  );
}