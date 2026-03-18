import ProfileMenu from "@/components/fragments/ProfileMenu";
import { NavLink } from "react-router-dom";

const DesktopNavbar = () => {
  const navbarItems = [
    {
      name: "Home",
      link: "/",
      id: "home",
    },
    {
      name: "Games",
      link: "/games",
      id: "games",
    },
    {
      name: "Rewards",
      link: "/rewards",
      id: "rewards",
    },
    {
      name: "Discover",
      link: "/discover",
      id: "discover",
    },
    {
      name: "Global Rank",
      link: "/rank",
      id: "rank",
    },
  ];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ul className="lg:flex hidden gap-10 items-center">
      {navbarItems.map((item, index) => (
        <li key={item.index}>
          <button
            onClick={() => scrollToSection(item.id)}
            className={({ isActive }) =>
              `text-lg font-normal ${isActive ? "text-navy" : "text-gray"}`
            }
          >
            {item.name}
          </button>
        </li>
      ))}

      <ProfileMenu align="end" />

      {/* <li>
        <NavLink
          to="/login"
          className="text-lg font-normal text-navy bg-abu py-3 px-7 rounded-full"
        >
          Sign In
        </NavLink>
      </li> */}
    </ul>
  );
};

export default DesktopNavbar;
