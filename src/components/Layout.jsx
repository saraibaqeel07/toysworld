import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";
import { useReveal } from "../lib/useReveal";

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  useReveal();

  return (
    <>
      <Header />
      <main key={pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
