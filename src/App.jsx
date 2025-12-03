import React from "react";
import { useTranslation } from "react-i18next";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Layout from "./pages/Layout";
import Home from "./pages/home";
import Catalog from "./pages/catalog";
import Single from "./pages/single";
import About from "./pages/about";
import Contact from "./pages/contact";
import Info from "./pages/info";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/catalog", element: <Catalog /> },
      { path: "/single", element: <Single /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/info/:id", element: <Info /> },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
