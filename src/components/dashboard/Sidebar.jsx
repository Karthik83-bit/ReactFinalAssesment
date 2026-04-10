import { NavLink } from "react-router-dom";
import logo from "../../assets/Punjab_National_Bank_logo 1.png";

const menuItems = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Transaction Reports", path: "/transactions" },
  { name: "QR Details", path: "/qr-details" },
  { name: "Language Update", path: "/language" },
  { name: "Help & Support", path: "/support" },
];

// This component renders the sidebar navigation for the dashboard, allowing users to navigate between different sections of the application.
function Sidebar({ isOpen }) {
  return (
    <aside
      className={`sticky top-0 h-screen flex-shrink-0 border-r border-[var(--theme-border)] bg-white transition-all duration-300 ${
        isOpen ? "w-[260px]" : "w-[88px]"
      }`}
    >
      <div
        className={`flex items-center border-b border-[var(--theme-border)] px-5 transition-all duration-300 ${
          isOpen ? "h-[76px] justify-start" : "h-[76px] justify-center"
        }`}
      >
        <img
          src={logo}
          alt="Punjab National Bank Logo"
          className={`w-auto object-contain transition-all duration-300 ${
            isOpen ? "h-[40px]" : "h-[28px]"
          }`}
        />
      </div>

      <nav className="space-y-1 px-3 py-5">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={!isOpen ? item.name : ""}
            className={({ isActive }) =>
              `flex items-center rounded-[14px] transition-all duration-200 ${
                isOpen
                  ? "h-[44px] px-4 text-[14px] font-semibold"
                  : "h-[44px] justify-center px-2 text-[13px] font-semibold"
              } ${
                isActive
                  ? "bg-[var(--theme-primary-soft)] text-[var(--theme-primary)]"
                  : "text-[#50474e] hover:bg-[#faf6f4] hover:text-[var(--theme-primary)]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`mr-3 h-2.5 w-2.5 rounded-full ${
                    isOpen ? "block" : "hidden"
                  } ${isActive ? "bg-[var(--theme-accent)]" : "bg-[#d9cfd1]"}`}
                />
                <span className={isOpen ? "block" : "block text-center"}>
                  {isOpen ? item.name : item.name.charAt(0)}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
