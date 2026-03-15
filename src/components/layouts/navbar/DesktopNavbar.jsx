import { NavLink } from "react-router-dom";

const DesktopNavbar = () => {
  const navbarItems = [
    {
      name: "Home",
      link: "/",
    },
    {
      name: "Games",
      link: "/games",
    },
    {
      name: "Rewards",
      link: "/rewards",
    },
    {
      name: "Discover",
      link: "/discover",
    },
    {
      name: "Global Rank",
      link: "/rank",
    },
  ];

  return (
    <ul className="lg:flex hidden gap-10">
      {navbarItems.map((item) => (
        <li key={item.link}>
          <NavLink
            to={item.link}
            className={({ isActive }) =>
              `text-lg font-normal ${
                isActive ? "text-navy" : "text-gray"
              }`
            }
          >
            {item.name}
          </NavLink>
        </li>
      ))}

      <li>
        <NavLink
          to="/login"
          className="text-lg font-normal text-navy bg-abu py-3 px-7 rounded-full"
        >
          Sign In
        </NavLink>
      </li>
    </ul>
  );
};

export default DesktopNavbar;
