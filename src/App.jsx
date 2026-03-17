import { Route, Routes, useLocation } from "react-router-dom";
import Homepage from "./pages/Home/Home";
import Navbar from "./components/layouts/navbar/Navbar";
import Footer from "./components/layouts/Footer";

function App() {
  const location = useLocation();

  const hideNavbarRoutes = ["/login", "/register"];
  const shouldHideNavbar = hideNavbarRoutes.some((route) =>
    location.pathname.startsWith(route),
  );

  return (
    <>
      {!shouldHideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Homepage />} />
      </Routes>
      {!shouldHideNavbar && <Footer />}
    </>
  );
}

export default App;
