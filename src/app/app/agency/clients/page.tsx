"use client";
import React from "react";
import { Plus, UserCog } from "lucide-react";
import { Card, SectionLabel, Input } from "@/components/ui/primitives";
import { Button } from "@/components/ui/Button";
import { Drawer, Modal, useToast } from "@/components/ui/overlays";
import { CLIENTS, type Client } from "@/lib/demo-data";

export default function ClientManagementPage() {
  const toast = useToast();
  const [clients, setClients] = React.useState<Client[]>(CLIENTS);
  const [openClient, setOpenClient] = React.useState<Client | null>(null);
  const [addOpen, setAddOpen] = React.useState(false);
  const [newName, setNewName] = React.useState("");

  const impersonate = (name: string) => {
    toast({ tone: "info", text: `Switched into ${name}'s workspace` });
    setOpenClient(null);
  };

  const suspend = (id: string) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
    toast({ tone: "warning", text: `${openClient?.name} suspended` });
    setOpenClient(null);
  };

  const addClient = () => {
    if (!newName.trim()) return;
    setClients((prev) => [
      ...prev,
      { id: newName.toLowerCase().replace(/\s+/g, "-"), name: newName, plan: "Starter", seats: 1, usagePct: 0, health: "good" },
    ]);
    toast({ tone: "success", text: `${newName} added` });
    setNewName("");
    setAddOpen(false);
  };

  return (
    <div className="mx-auto max-w-[1100px] space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1">Client Management</h1>
          <p className="mt-1 text-small text-text-muted">Add clients, assign seats, and view usage.</p>
        </div>
        <Button leftIcon={<Plus className="h-4 w-4" />} onClick={() => setAddOpen(true)}>Add client</Button>
      </header>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-start">
            <thead>
              <tr className="border-b border-border bg-bg-subtle">
                {["Client", "Plan", "Seats", "Usage", "Health", ""].map((h) => (
                  <th key={h} className="px-4 py-3 text-start text-label font-bold uppercase text-text-muted">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {clients.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 text-small font-semibold">{c.name}</td>
                  <td className="px-4 py-3 text-small text-text-muted">{c.plan}</td>
                  <td className="px-4 py-3 text-small tabular-nums text-text-muted">{c.seats}</td>
                  <td className="px-4 py-3">
                    <span className={`text-small font-semibold tabular-nums ${c.usagePct > 85 ? "text-accent-hover" : "text-text"}`}>
                      {c.usagePct}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 text-label font-semibold ${c.health === "good" ? "text-success" : "text-accent-hover"}`}>
                      <span className={`h-1.5 w-1.5 rounded-badge ${c.health === "good" ? "bg-success" : "bg-accent"}`} />
                      {c.health === "good" ? "Healthy" : "At risk"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-end">
                    <button onClick={() => setOpenClient(c)} className="rounded-button p-1.5 text-text-muted hover:bg-surface-hover hover:text-text focus-ring">
                      <UserCog className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {clients.length === 0 && (
                <tr><td colSpan={6} className="p-6 text-center text-small text-text-muted">No clients yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Drawer open={!!openClient} onClose={() => setOpenClient(null)} title={openClient?.name ?? ""}>
        {openClient && (
          <div className="space-y-5">
            <div>
              <SectionLabel className="mb-2">Plan</SectionLabel>
              <p className="text-small text-text-muted">{openClient.plan} · {openClient.seats} seats · {openClient.usagePct}% of quota used</p>
            </div>
            <Button block onClick={() => impersonate(openClient.name)}>Impersonate workspace</Button>
            <Button block variant="danger" onClick={() => suspend(openClient.id)}>Suspend client</Button>
          </div>
        )}
      </Drawer>

      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add client"
        footer={
          <>
            <Button variant="ghost" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={addClient}>Add client</Button>
          </>
        }
      >
        <Input placeholder="Client name" value={newName} onChange={(e) => setNewName(e.target.value)} />
      </Modal>
    </div>
  );
}
