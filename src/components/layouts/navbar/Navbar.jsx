import DesktopNavbar from "./DesktopNavbar";

const Navbar = () => {
  return (
    <nav className="max-w-6xl mx-auto px-4 lg:px-0 mt-10 flex justify-between items-center">
      <img src="/assets/logo.png" alt="" className="w-15 h-15" />
      <DesktopNavbar />
    </nav>
  );
};

export default Navbar;
