import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const links = [
    { name: "Home", path: "/" },
    { name: "Portfolios", path: "/portfolio" },

  ];

  return (
    <div className="w-64 h-screen bg-white border-r fixed left-0 top-0 p-5">
      <h1 className="text-xl font-bold mb-6">CapitalMind Premium</h1>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.name}>
            <NavLink
              to={link.path}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md ${
                  isActive ? "bg-gray-200 font-semibold" : "hover:bg-gray-100"
                }`
              }
            >
              {link.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

