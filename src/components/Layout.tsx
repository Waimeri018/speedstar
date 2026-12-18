import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Layout = () => (
  <div className="flex min-h-screen flex-col">
    <a
      href="#main"
      className="absolute left-2 top-2 z-30 -translate-y-20 rounded-lg bg-star px-4 py-2 font-bold text-black focus:translate-y-0"
    >
      Skip to content
    </a>
    <Header />
    <main id="main" className="flex-1 px-4 pb-16 sm:px-8 lg:px-14">
      <Outlet />
    </main>
    <Footer />
  </div>
);

export default Layout;
