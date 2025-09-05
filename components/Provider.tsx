"use client";
import { Fragment } from "react";
import { ToastContainer } from "react-toastify";
import Navbar from "./Navbar";
import Footer from "./Footer";
const Provider = ({ children }: { children: React.ReactNode }) => {
  return (
    <Fragment>
      <main className="min-h-screen">
        <Navbar />
        {children}
        <ToastContainer />
        <Footer />
      </main>
    </Fragment>
  );
};

export default Provider;
