import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { LogOut, ChevronLeft, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { AppSwitcher } from "./app-switcher";
import { useAppContext } from "@/context/app-context";
import { getNavItems } from "@/config/navigation";
import { Button } from "@/components/ui/button";

export function AppSidebar() {
  const { activeApp } = useAppContext();
  const sections = getNavItems(activeApp.id);
  const [isReduced, setIsReduced] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const [showSidebar, setShowSidebar] = useState(false);

  const handleResizeSidebar = () => {
    setIsReduced(!isReduced);
  };

  const toggleSubMenu = (itemLabel) => {
    setOpenSubMenu(openSubMenu === itemLabel ? null : itemLabel);
  };

  return (
    <>
      {/* Mobile overlay */}
      {showSidebar && (
        <div
          className="fixed inset-0 z-20 transition-opacity bg-black opacity-50 lg:hidden"
          onClick={() => setShowSidebar(false)}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={cn(
          "sidebar-container fixed inset-y-0 left-0 z-30 overflow-y-auto transition-all duration-300 transform lg:translate-x-0 lg:static lg:inset-0 bg-sidebar flex flex-col h-full",
          showSidebar ? "translate-x-0 ease-out" : "-translate-x-full ease-in lg:translate-x-0",
          isReduced ? "w-16 p-2" : "w-64"
        )}
      >
        {/* Header */}
        <div
          className={cn(
            "flex items-center justify-between border-b border-sidebar-border",
            isReduced ? "py-6 px-4 justify-center" : "py-6 pl-6 pr-2"
          )}
        >
          {!isReduced && (
            <div className="flex">
              <AppSwitcher />
            </div>
          )}

          {/* Resize button - desktop only */}
          <button
            type="button"
            onClick={handleResizeSidebar}
            className="hidden md:flex h-8 w-8 items-center justify-center rounded-full hover:bg-sidebar-accent/50 transition-colors"
            title={isReduced ? "Espandi sidebar" : "Riduci sidebar"}
          >
            <ChevronLeft
              size={16}
              className={cn(
                "text-sidebar-accent-foreground transition-transform",
                isReduced && "rotate-180"
              )}
            />
          </button>
        </div>

        {/* Navigation */}
        <nav className={cn("flex-1 space-y-4", isReduced ? "px-0" : "px-6 py-4")}>
          {sections.map((section, sectionIdx) => (
            <div key={sectionIdx}>
              {/* Section title */}
              {!isReduced && sections.length > 1 && (
                <p className="px-3 py-2 text-xs font-medium text-sidebar-foreground/60 uppercase tracking-wider mb-2">
                  {section.text}
                </p>
              )}

              {/* Section items */}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = window.location.pathname === item.path;

                  return (
                    <div key={item.label}>
                      <NavLink
                        to={item.path}
                        onClick={() => setShowSidebar(false)}
                        className={({ isActive: routeActive }) =>
                          cn(
                            "flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors",
                            "sidebar-item",
                            routeActive || isActive
                              ? "bg-sidebar-accent text-sidebar-primary font-semibold"
                              : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                            isReduced && "justify-center"
                          )
                        }
                        title={item.label}
                      >
                        <Icon size={16} className="flex-shrink-0" />
                        {!isReduced && <span>{item.label}</span>}
                      </NavLink>

                      {/* Subitems - if any */}
                      {item.subitems && item.subitems.length > 0 && !isReduced && (
                        <div className={cn(
                          "ml-1 space-y-1 overflow-hidden transition-all",
                          openSubMenu === item.label ? "max-h-96" : "max-h-0"
                        )}>
                          {item.subitems.map((subitem) => {
                            const SubIcon = subitem.icon;
                            return (
                              <NavLink
                                key={subitem.label}
                                to={subitem.path}
                                onClick={() => setShowSidebar(false)}
                                className={({ isActive: routeActive }) =>
                                  cn(
                                    "flex items-center gap-2 rounded-lg px-4 py-2 text-xs transition-colors",
                                    "sidebar-subitem",
                                    routeActive
                                      ? "bg-sidebar-accent/50 text-sidebar-primary font-semibold"
                                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent/30"
                                  )
                                }
                                title={subitem.label}
                              >
                                <SubIcon size={14} className="flex-shrink-0" />
                                <span>{subitem.label}</span>
                              </NavLink>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border p-4">
          <Button
            variant="ghost"
            className={cn(
              "w-full transition-colors text-sidebar-foreground hover:text-sidebar-primary hover:bg-sidebar-accent/50",
              isReduced && "justify-center p-2"
            )}
            title="Disconnetti"
          >
            <LogOut size={16} />
            {!isReduced && <span className="ml-3">Disconnetti</span>}
          </Button>
        </div>
      </aside>

      {/* Mobile menu toggle - hidden on desktop */}
      <button
        type="button"
        onClick={() => setShowSidebar(!showSidebar)}
        className="fixed bottom-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-sidebar text-sidebar-foreground hover:bg-sidebar-accent"
        title="Apri menu"
      >
        <Menu size={24} />
      </button>
    </>
  );
}
