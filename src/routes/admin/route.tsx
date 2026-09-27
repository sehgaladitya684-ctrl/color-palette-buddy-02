import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AppShell } from "@/components/sahayak/ui";
import { readSessionRole } from "@/lib/sahayak/store";

export const Route = createFileRoute("/admin")({
  ssr: false,
  beforeLoad: () => {
    const role = readSessionRole();
    if (role !== "admin") throw redirect({ to: "/auth", search: { role: "admin" } });
  },
  component: () => (
    <AppShell role="admin">
      <Outlet />
    </AppShell>
  ),
});
