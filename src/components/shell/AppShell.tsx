"use client";
import React from "react";
import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { LocaleProvider } from "@/lib/i18n";
import { ToastProvider } from "@/components/ui/overlays";

/** Global search text, owned by the shell so any page can filter against it. */
const SearchCtx = React.createContext("");
export const useSearch = () => React.useContext(SearchCtx);

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const [query, setQuery] = React.useState("");

  return (
    <LocaleProvider>
      <ToastProvider>
        <div className="flex h-screen overflow-hidden bg-bg-subtle">
          <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
          <div className="flex min-w-0 flex-1 flex-col">
            <TopBar query={query} onQuery={setQuery} />
            <SearchCtx.Provider value={query}>
              <main className="flex-1 overflow-y-auto px-8 py-6">{children}</main>
            </SearchCtx.Provider>
          </div>
        </div>
      </ToastProvider>
    </LocaleProvider>
  );
}
