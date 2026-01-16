const API_BASE = "https://playground.4geeks.com/contact";
const AGENDA = import.meta.env.VITE_AGENDA_SLUG || "contact-list-default";

export const initialStore = () => ({
  contacts: [],
  loading: false,
  error: null
});

export default function storeReducer(state, action) {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "SET_CONTACTS":
      return { ...state, contacts: action.payload, error: null };
    default:
      return state;
  }
}

async function jsonFetch(url, options = {}) {
  const resp = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  return resp.status === 204 ? null : resp.json();
}

async function ensureAgenda() {
  try {
    await jsonFetch(`${API_BASE}/agendas/${AGENDA}`, { method: "POST" });
  } catch (_) {}
}

export const storeActions = (dispatch) => {
  const actions = {
    loadContacts: async () => {
      dispatch({ type: "SET_LOADING", payload: true });
      try {
        await ensureAgenda();
        const data = await jsonFetch(`${API_BASE}/agendas/${AGENDA}/contacts`);
        dispatch({ type: "SET_CONTACTS", payload: data.contacts ?? data });
      } catch (e) {
        dispatch({ type: "SET_ERROR", payload: e.message });
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    },

    createContact: async (contact) => {
      await jsonFetch(`${API_BASE}/agendas/${AGENDA}/contacts`, {
        method: "POST",
        body: JSON.stringify(contact)
      });
      await actions.loadContacts();
    },

    updateContact: async (id, contact) => {
      await jsonFetch(`${API_BASE}/agendas/${AGENDA}/contacts/${id}`, {
        method: "PUT",
        body: JSON.stringify(contact)
      });
      await actions.loadContacts();
    },

    deleteContact: async (id) => {
      await jsonFetch(`${API_BASE}/agendas/${AGENDA}/contacts/${id}`, { method: "DELETE" });
      await actions.loadContacts();
    }
  };
  return actions;
};