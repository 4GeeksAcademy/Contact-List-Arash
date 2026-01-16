import React, { createContext, useReducer } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./routes.jsx";

import "bootstrap-icons/font/bootstrap-icons.css";

import storeReducer, { initialStore } from "./store.js";

export const Context = createContext(null);

export function ContextProvider({ children }) {
  const [store, dispatch] = useReducer(storeReducer, initialStore());
  return <Context.Provider value={{ store, dispatch }}>{children}</Context.Provider>;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ContextProvider>
      <RouterProvider router={router} />
    </ContextProvider>
  </React.StrictMode>
);