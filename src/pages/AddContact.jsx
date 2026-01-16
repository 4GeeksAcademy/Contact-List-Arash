import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export default function AddContact() {
  const { id } = useParams();
  const isEdit = Boolean(id);

  const navigate = useNavigate();
  const { store, actions } = useGlobalReducer();

  const contactToEdit = useMemo(() => {
    if (!isEdit) return null;
    return store.contacts.find((c) => String(c.id) === String(id)) || null;
  }, [isEdit, id, store.contacts]);

  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });

  useEffect(() => {
    if (isEdit && store.contacts.length === 0) actions.loadContacts();
  }, []);

  useEffect(() => {
    if (contactToEdit) {
      setForm({
        name: contactToEdit.name || "",
        email: contactToEdit.email || "",
        phone: contactToEdit.phone || "",
        address: contactToEdit.address || ""
      });
    }
  }, [contactToEdit]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.address) return alert("Fill all fields");

    if (isEdit) await actions.updateContact(id, form);
    else await actions.createContact(form);

    navigate("/");
  };

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">{isEdit ? "Edit contact" : "Add a new contact"}</h2>

      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input className="form-control" placeholder="Enter Full Name" name="name" value={form.name} onChange={onChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input className="form-control" placeholder="Enter Email" name="email" value={form.email} onChange={onChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input className="form-control" placeholder="Enter Phone" name="phone" value={form.phone} onChange={onChange} />
        </div>

        <div className="mb-3">
          <label className="form-label">Address</label>
          <input className="form-control" placeholder="Enter Address" name="address" value={form.address} onChange={onChange} />
        </div>

        <button className="btn btn-primary w-100" type="submit" disabled={store.loading}>
          Save
        </button>
      </form>

      <div className="mt-3">
        <Link to="/">or get back to contacts</Link>
      </div>
    </div>
  );
}