import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AppShell } from "@/components/sahayak/ui";
import { readSessionRole } from "@/lib/sahayak/store";

export const Route = createFileRoute("/customer")({
  ssr: false,
  beforeLoad: () => {
    const role = readSessionRole();
    if (role !== "customer") throw redirect({ to: "/auth", search: { role: "customer" } });
  },
  component: () => (
    <AppShell role="customer">
      <Outlet />
    </AppShell>
  ),
});
