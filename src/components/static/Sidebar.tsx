
import {
  LayoutDashboard,
  FolderKanban,
  ListTodo,
  CalendarDays,
  Target,
  Timer,
  NotebookPen,
  Users,
  ChartNoAxesCombined,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router-dom"


const Sidebar = () => {
const navList = [
  { name: "Overview", icon: LayoutDashboard, href: "/" },
  { name: "My Projects", icon: FolderKanban, href: "/myproject" },
  { name: "Tasks", icon: ListTodo, href: "/tasks" },
  { name: "Calendar", icon: CalendarDays, href: "/calendar" },
  { name: "Goals & Milestones", icon: Target, href: "/milestones" },
  { name: "Time Tracking", icon: Timer, href: "/time-tracking" },
  { name: "Notes & Documentation", icon: NotebookPen, href: "/notes" },
  { name: "Team Workspace", icon: Users, href: "/team" },
  { name: "Analytics", icon: ChartNoAxesCombined, href: "/analytics" },
  { name: "Settings", icon: Settings, href: "/settings" },
];
  return (
    <aside className="bg-slate-900 h-screen w-full">
      <div className="flex flex-col w-full">

        <div className="px-5 py-6">
          <h1 className="text-white font-bold text-xl">
            NEXORA Hub
          </h1>
        </div>

        <nav className="w-full px-3">
          <ul className="flex flex-col gap-2">
            {navList.map((item) => {
  const Icon = item.icon;

  return (
    <li key={item.name} className="w-full">
      <NavLink
        to={item.href}
        className={({ isActive }) =>
          `flex items-center gap-3 w-full px-3 py-3 rounded-lg transition-colors
          ${
            isActive
              ? "bg-blue-600 text-white"
              : "text-slate-400 hover:bg-slate-800 hover:text-white"
          }`
        }
      >
        <Icon size={19} strokeWidth={1.8} />

        <span className="text-sm font-medium">
          {item.name}
        </span>
      </NavLink>
    </li>
  );
})}
          </ul>
        </nav>

      </div>
    </aside>
  );
};

export default Sidebar;
