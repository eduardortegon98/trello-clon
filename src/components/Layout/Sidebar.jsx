import { NavLink } from "react-router-dom";
import { sidebarRoutes } from "@/routes/sidebar.routes";

const Sidebar = () => {
  return (
    <aside className="flex h-screen w-72 flex-col border-r border-white/10 bg-black/15 backdrop-blur-2xl">
      {/* Logo */}
      <div className="border-b border-white/10 px-6 py-8">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          Boardly
        </h1>

        <p className="mt-2 text-sm text-violet-200">
          Project Management
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 overflow-y-auto p-4">
        {sidebarRoutes.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `
              group flex items-center gap-3 rounded-xl px-4 py-3
              transition-all duration-300
              ${
                isActive
                  ? "bg-white/15 text-white shadow-lg backdrop-blur-xl"
                  : "text-violet-200 hover:bg-white/10 hover:text-white"
              }
            `
            }
          >
            <Icon
              size={20}
              className="transition-transform duration-300 group-hover:scale-110"
            />

            <span className="font-medium">{name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 p-5">
        <p className="text-xs text-violet-300">
          Boardly v1.0
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;