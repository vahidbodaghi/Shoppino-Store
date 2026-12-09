import { Outlet } from "react-router";
import Topbar from "../Topbar/Topbar";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

function AppLayoute() {
  return (
    <div className="min-h-screen bg-white">
      <Topbar />
      <Header />

      <main>
        <Outlet />
      </main>
      <footer>
        <Footer/>
      </footer>
    </div>
  );
}

export default AppLayoute;
