import {
  Bell,
  Search,
  Plus,
  Settings,
  UserCircle2,
} from "lucide-react";

const Navbar = () => {
  return (
    <header
      className="
        flex h-16 items-center justify-between
        border-b border-white/10
        bg-white/5
        px-6
        backdrop-blur-xl
      "
    >


      {/* Center */}
      <div className="relative hidden w-full max-w-md md:block">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-violet-300"
        />

        <input
          type="text"
          placeholder="Search..."
          className="
            h-11
            w-full
            rounded-xl
            border border-white/10
            bg-white/10
            pl-11
            pr-4
            text-white
            placeholder:text-violet-300
            outline-none
            transition
            focus:border-violet-400
          "
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <button
          className="
            flex h-11 w-11 items-center justify-center
            rounded-xl
            bg-white/10
            text-violet-100
            transition
            hover:bg-white/20
          "
        >
          <Plus size={18} />
        </button>

        <button
          className="
            flex h-11 w-11 items-center justify-center
            rounded-xl
            bg-white/10
            text-violet-100
            transition
            hover:bg-white/20
          "
        >
          <Bell size={18} />
        </button>

        <button
          className="
            flex h-11 w-11 items-center justify-center
            rounded-xl
            bg-white/10
            text-violet-100
            transition
            hover:bg-white/20
          "
        >
          <Settings size={18} />
        </button>

        <div
          className="
            flex items-center gap-3
            rounded-xl
            border border-white/10
            bg-white/10
            px-3
            py-2
          "
        >
          <UserCircle2
            size={34}
            className="text-violet-200"
          />

          <div className="hidden lg:block">
            <p className="text-sm font-semibold text-white">
              Eduard
            </p>

            <p className="text-xs text-violet-300">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;