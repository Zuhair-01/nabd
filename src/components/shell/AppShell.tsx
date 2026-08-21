"use client";
import React from "react";
import { Sidebar, MobileSidebarDrawer } from "./Sidebar";
import { TopBar } from "./TopBar";
import { LocaleProvider } from "@/lib/i18n";
import { ToastProvider } from "@/components/ui/overlays";

/** Global search text, owned by the shell so any page can filter against it. */
const SearchCtx = React.createContext("");
export const useSearch = () => React.useContext(SearchCtx);

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  return (
    <LocaleProvider>
      <ToastProvider>
        <div className="flex h-screen overflow-hidden bg-bg-subtle">
          <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
          <MobileSidebarDrawer open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
          <div className="flex min-w-0 flex-1 flex-col">
            <TopBar query={query} onQuery={setQuery} onMenuClick={() => setMobileNavOpen(true)} />
            <SearchCtx.Provider value={query}>
              <main className="flex-1 overflow-y-auto overflow-x-hidden px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
                {children}
              </main>
            </SearchCtx.Provider>
          </div>
        </div>
      </ToastProvider>
    </LocaleProvider>
  );
}
