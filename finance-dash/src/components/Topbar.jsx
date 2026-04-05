import { useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const pageTitles = {
  "/": "Dashboard",
  "/transactions": "Transactions",
  "/insights": "Insights",
};

const Topbar = () => {
  const { activeRole, switchRole } = useAppContext();
  const location = useLocation();

  const title = pageTitles[location.pathname] || "Dashboard";

  return (
    <header className="h-16 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-6 sticky top-0 z-10">

      <h1 className="text-white font-semibold text-lg tracking-tight">{title}</h1>

      <div className="flex items-center gap-4">

        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
            activeRole === "admin"
              ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
              : "bg-blue-500/10 text-blue-400 border-blue-500/20"
          }`}
        >
          {activeRole === "admin" ? "Admin" : "Viewer"}
        </span>

        <select
          value={activeRole}
          onChange={(e) => switchRole(e.target.value)}
          className="bg-zinc-800 text-zinc-300 text-sm border border-zinc-700 rounded-lg px-3 py-1.5 cursor-pointer focus:outline-none focus:border-emerald-500 transition-colors"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </header>
  );
};

export default Topbar;