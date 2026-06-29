import {
  LayoutDashboard,
  FolderKanban,
  CalendarDays,
  Users,
  Settings,
} from "lucide-react";

export const sidebarRoutes = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Boards",
    path: "/boards",
    icon: FolderKanban,
  },
  {
    name: "Calendar",
    path: "/calendar",
    icon: CalendarDays,
  },
  {
    name: "Team",
    path: "/members",
    icon: Users,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: Settings,
  },
];