import Navbar from "./Navbar";
import Footer from "./footer";
import { Outlet } from "react-router-dom";
import { AuthProvider } from "../AuthContext";
const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <AuthProvider>
<Navbar />
      <main className="flex-grow pt-10">
        <Outlet />
      </main>
      <Footer />
      </AuthProvider>
      
    </div>
  );
};

export default Layout;