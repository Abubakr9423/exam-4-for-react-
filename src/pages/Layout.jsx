import React from "react";
import { Outlet } from "react-router";
import Header from "../components/header";
import { useTheme } from "@/components/ThemeProvider";
import { Button } from "@mui/material";
import Footer from "@/components/footer";

const Layout = () => {


  return (
    <>
      <header>
        <Header />
      </header>
      <main>
        <Outlet />
      </main>
      <Footer/>
    </>
  );
};

export default Layout;
