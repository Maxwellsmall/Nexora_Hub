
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

const Sidebar = () => {
  const navList = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "My Projects", icon: FolderKanban },
    { name: "Tasks", icon: ListTodo },
    { name: "Calendar", icon: CalendarDays },
    { name: "Goals & Milestones", icon: Target },
    { name: "Time Tracking", icon: Timer },
    { name: "Notes & Documentation", icon: NotebookPen },
    { name: "Team Workspace", icon: Users },
    { name: "Analytics", icon: ChartNoAxesCombined },
    { name: "Settings", icon: Settings },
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
                <li
                  key={item.name}
                  className="w-full"
                >
                  <button className="flex items-center gap-3 w-full px-3 py-3 cursor-pointer rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors">
                    <Icon size={19} strokeWidth={1.8} />

                    <span className="text-sm font-medium">
                      {item.name}
                    </span>
                  </button>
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
