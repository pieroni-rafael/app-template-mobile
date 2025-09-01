import { useNavigate, useLocation } from "react-router-dom";
import { PenTool, Calendar, BarChart3, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;

  // [CUSTOMIZE] Update these navigation items for your app
  const navItems = [
    {
      label: "Home", // [CHANGE_ME] Update label
      icon: PenTool, // [CHANGE_ME] Update icon (from lucide-react)
      path: "/home", // [CHANGE_ME] Update path
      active: path === "/home",
    },
    {
      label: "Dashboard", // [CHANGE_ME] Update label
      icon: Calendar, // [CHANGE_ME] Update icon
      path: "/dashboard", // [CHANGE_ME] Update path
      active: path === "/dashboard",
    },
    {
      label: "Analytics", // [CHANGE_ME] Update label
      icon: BarChart3, // [CHANGE_ME] Update icon
      path: "/analytics", // [CHANGE_ME] Update path
      active: path === "/analytics",
    },
    {
      label: "Settings", // [CHANGE_ME] Update label (or keep as is)
      icon: Settings,
      path: "/settings",
      active: path === "/settings",
    },
  ];

  return (
    <nav className="w-full bg-background/95 backdrop-blur-md border-t border-border/50">
      <div className="max-w-lg mx-auto flex justify-around items-center px-4 py-3 bottom-nav-safe">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={cn(
              "relative flex flex-col items-center justify-center p-2.5 rounded-xl transition-all duration-300 min-w-[70px] group",
              item.active
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {/* Active indicator */}
            {item.active && (
              <div className="absolute inset-0 bg-primary/10 rounded-xl blur-sm" />
            )}

            <div
              className={cn(
                "relative transition-all duration-300",
                item.active
                  ? "transform scale-110"
                  : "group-hover:transform group-hover:scale-105"
              )}
            >
              <item.icon
                size={22}
                className={cn(
                  "transition-all duration-300",
                  item.active
                    ? "text-primary"
                    : "text-muted-foreground group-hover:text-foreground"
                )}
                strokeWidth={item.active ? 2.5 : 2}
              />
            </div>
            <span
              className={cn(
                "text-xs mt-1.5 font-medium transition-all duration-300",
                item.active
                  ? "text-primary"
                  : "text-muted-foreground group-hover:text-foreground"
              )}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavigation;
