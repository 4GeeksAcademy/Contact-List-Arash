import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout.jsx";

import Contacts from "./pages/Contacts.jsx";
import AddContact from "./pages/AddContact.jsx";

export default createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Contacts /> },
      { path: "add", element: <AddContact /> },
      { path: "edit/:id", element: <AddContact /> }
    ]
  }
]);