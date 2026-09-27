import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AppShell } from "@/components/sahayak/ui";
import { readSessionRole } from "@/lib/sahayak/store";

export const Route = createFileRoute("/worker")({
  ssr: false,
  beforeLoad: () => {
    const role = readSessionRole();
    if (role !== "worker") throw redirect({ to: "/auth", search: { role: "worker" } });
  },
  component: () => (
    <AppShell role="worker">
      <Outlet />
    </AppShell>
  ),
});
