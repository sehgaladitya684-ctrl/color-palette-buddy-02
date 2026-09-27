import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { useSahayak, type Role } from "@/lib/sahayak/store";

export type NavItem = { label: string; to: string; ico: string };

export const NAV: Record<Role, NavItem[]> = {
  customer: [
    { label: "Home", to: "/customer/dashboard", ico: "🏠" },
    { label: "Book a Service", to: "/customer/book-service", ico: "📝" },
    { label: "My Bookings", to: "/customer/bookings", ico: "📋" },
    { label: "Fair Matching", to: "/customer/fair-matching", ico: "⚖️" },
    { label: "Live Job Tracking", to: "/customer/live-tracking", ico: "📍" },
    { label: "Messages", to: "/customer/messages", ico: "💬" },
    { label: "Transparent Payment", to: "/customer/payments", ico: "🧾" },
    { label: "Profile", to: "/customer/profile", ico: "👤" },
    { label: "Help / Grievance", to: "/customer/help", ico: "🛟" },
  ],
  worker: [
    { label: "Dashboard", to: "/worker/dashboard", ico: "🏠" },
    { label: "My Field of Work", to: "/worker/profile", ico: "🧰" },
    { label: "Available Jobs", to: "/worker/jobs", ico: "📥" },
    { label: "My Customers", to: "/worker/customers", ico: "👥" },
    { label: "Messages", to: "/worker/messages", ico: "💬" },
    { label: "Calls", to: "/worker/calls", ico: "📞" },
    { label: "My Jobs", to: "/worker/my-jobs", ico: "📋" },
    { label: "Set My Rates", to: "/worker/rates", ico: "💲" },
    { label: "Earnings / Passbook", to: "/worker/passbook", ico: "📒" },
    { label: "Welfare & Insurance", to: "/worker/welfare", ico: "🛡️" },
    { label: "Training", to: "/worker/training", ico: "🎓" },
    { label: "Profile", to: "/worker/profile", ico: "👤" },
  ],
  admin: [
    { label: "Dashboard", to: "/admin/dashboard", ico: "🏠" },
    { label: "Workers", to: "/admin/workers", ico: "🧰" },
    { label: "Customers", to: "/admin/customers", ico: "👥" },
    { label: "Jobs & Bookings", to: "/admin/jobs", ico: "📋" },
    { label: "Fair Allocation", to: "/admin/fair-matching", ico: "⚖️" },
    { label: "Payments", to: "/admin/payments", ico: "🧾" },
    { label: "Worker Earnings", to: "/admin/earnings", ico: "💰" },
    { label: "Welfare Fund", to: "/admin/welfare", ico: "🛡️" },
    { label: "Complaints / Grievances", to: "/admin/grievances", ico: "📣" },
    { label: "Services", to: "/admin/services", ico: "🛠️" },
    { label: "Reports & Analytics", to: "/admin/reports", ico: "📊" },
    { label: "Settings", to: "/admin/settings", ico: "⚙️" },
    { label: "Admin Profile", to: "/admin/profile", ico: "👤" },
  ],
};
const ROLE_LABEL: Record<Role, string> = { customer: "Customer", worker: "Worker-member", admin: "Cooperative Admin" };

export function AppShell({ role, children }: { role: Role; children: ReactNode }) {
  const { state, ready, api } = useSahayak();
  const navigate = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  if (!ready) return <div className="min-h-screen bg-ink" />;
  const logout = () => { api.signOut(); navigate({ to: "/auth", replace: true }); };
  const items = NAV[role];
  const nav = (
    <nav className="flex flex-col gap-0.5">
      {items.map((i) => {
        const on = path === i.to || (i.to !== `/${role}/dashboard` && path.startsWith(i.to + "/"));
        return (
          <Link key={i.label} to={i.to} onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded px-2.5 py-2.5 text-[14.5px] transition-colors ${on ? "bg-turmeric/10 font-medium text-paper" : "text-paper/60 hover:text-paper"}`}>
            <span className="w-5 text-center">{i.ico}</span>{i.label}
          </Link>
        );
      })}
      <button onClick={logout} className="mt-2 flex items-center gap-3 rounded px-2.5 py-2.5 text-left text-[14.5px] text-terracotta-tint/80 hover:text-paper">
        <span className="w-5 text-center">↩</span>Logout
      </button>
    </nav>
  );
  return (
    <div className="min-h-screen bg-ink font-sans text-paper antialiased lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="no-scrollbar hidden border-r border-paper/20 px-5 py-8 lg:sticky lg:top-0 lg:block lg:h-dvh lg:overflow-y-auto">
        <Brand role={role} name={state.session?.name} />
        {nav}
      </aside>
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-paper/20 bg-ink px-4 py-3 lg:hidden">
        <Link to="/" className="font-serif text-xl font-bold">SAHAYAK<em className="text-turmeric">.</em></Link>
        <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="grid size-10 place-items-center rounded-lg border border-paper/25 text-lg">{open ? "✕" : "☰"}</button>
      </header>
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-[61px] z-20 overflow-y-auto bg-ink px-5 py-5 lg:hidden">
          <Brand role={role} name={state.session?.name} />
          {nav}
        </div>
      )}
      <main className="min-w-0 bg-paper text-ink lg:min-h-dvh">
        <div className="screen-in mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </main>
    </div>
  );
}

function Brand({ role, name }: { role: Role; name?: string }) {
  return (
    <div className="mb-6">
      <Link to="/" className="font-serif text-3xl font-bold tracking-tight">SAHAYAK<em className="font-medium text-turmeric">.</em></Link>
      <div className="mt-3 border-t border-paper/20 pt-3 text-[12.5px] text-paper/55">{ROLE_LABEL[role]}</div>
      {name && <div className="text-[15px] font-medium">{name}</div>}
    </div>
  );
}

export function PageHeader({ title, sub, right }: { title: ReactNode; sub?: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
        {sub && <p className="mt-1 text-sm text-ink-soft">{sub}</p>}
      </div>
      {right}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-ink/10 bg-paper p-4 shadow-[0_10px_30px_-18px_rgba(28,43,52,0.35)] sm:p-5 ${className}`}>{children}</div>;
}
export function SectionTitle({ children }: { children: ReactNode }) {
  return <div className="mb-2.5 mt-6 text-[11px] font-semibold uppercase tracking-[0.08em] text-leaf-deep">{children}</div>;
}

type BtnProps = { children: ReactNode; onClick?: () => void; disabled?: boolean; variant?: "primary" | "outline" | "danger" | "ghost"; type?: "button" | "submit"; className?: string };
export function Btn({ children, onClick, disabled, variant = "primary", type = "button", className = "" }: BtnProps) {
  const v = {
    primary: "bg-leaf text-paper hover:bg-leaf-deep shadow-sm",
    outline: "border border-ink/15 text-ink hover:bg-paper-dim",
    danger: "border border-terracotta/40 text-terracotta hover:bg-terracotta-tint",
    ghost: "text-leaf hover:bg-leaf-tint",
  }[variant];
  return (
    <button type={type} onClick={onClick} disabled={disabled}
      className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${v} ${className}`}>
      {children}
    </button>
  );
}
export function BtnLink({ to, params, children, variant = "primary", className = "" }: { to: string; params?: Record<string, string>; children: ReactNode; variant?: "primary" | "outline"; className?: string }) {
  const v = variant === "primary" ? "bg-leaf text-paper hover:bg-leaf-deep shadow-sm" : "border border-ink/15 text-ink hover:bg-paper-dim";
  return <Link to={to} params={params as never} className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${v} ${className}`}>{children}</Link>;
}

const fieldCls = "w-full rounded-xl border border-ink/15 bg-paper px-3 py-2.5 text-[15px] outline-none placeholder:text-ink/35 focus:border-leaf focus:ring-2 focus:ring-leaf/20";
export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink-soft">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-terracotta">{error}</span>}
    </label>
  );
}
export const Input = (p: InputHTMLAttributes<HTMLInputElement>) => <input {...p} className={`${fieldCls} ${p.className ?? ""}`} />;
export const Select = (p: SelectHTMLAttributes<HTMLSelectElement>) => <select {...p} className={`${fieldCls} ${p.className ?? ""}`} />;
export const Textarea = (p: TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...p} className={`${fieldCls} ${p.className ?? ""}`} />;

export function Stat({ label, value, tone = "leaf" }: { label: string; value: ReactNode; tone?: "leaf" | "turmeric" | "terracotta" }) {
  const t = { leaf: "bg-leaf-tint", turmeric: "bg-turmeric-tint", terracotta: "bg-terracotta-tint" }[tone];
  return (
    <div className={`rounded-2xl p-4 ${t}`}>
      <div className="text-xs font-semibold text-ink-soft">{label}</div>
      <div className="mt-1 font-serif text-2xl font-bold">{value}</div>
    </div>
  );
}

export function Badge({ children, tone = "leaf" }: { children: ReactNode; tone?: "leaf" | "turmeric" | "terracotta" | "ink" }) {
  const t = { leaf: "bg-leaf-tint text-leaf-deep", turmeric: "bg-turmeric-tint text-ink", terracotta: "bg-terracotta-tint text-terracotta", ink: "bg-paper-dim text-ink-soft" }[tone];
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${t}`}>{children}</span>;
}
export const Verified = () => <Badge>✓ Verified</Badge>;

export function statusTone(s: string): "leaf" | "turmeric" | "terracotta" | "ink" {
  if (/paid|completed|resolved|active|verified|available|member|insured/i.test(s)) return "leaf";
  if (/pending|progress|review|assigned|busy|open|accepted|way|arrived|started|confirmed/i.test(s)) return "turmeric";
  if (/cancel|disput|suspend|reject|high|refund/i.test(s)) return "terracotta";
  return "ink";
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-ink/10">
      <table className="w-full min-w-[560px] text-left text-sm">
        <thead className="bg-paper-dim text-xs uppercase tracking-wide text-ink-soft">
          <tr>{head.map((h) => <th key={h} className="px-3 py-2.5 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={head.length} className="px-3 py-6 text-center text-ink-soft">No records found.</td></tr>}
          {rows.map((r, i) => <tr key={i} className="border-t border-ink/10">{r.map((c, j) => <td key={j} className="px-3 py-2.5 align-middle">{c}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  );
}

export function Avatar({ name, size = 44 }: { name: string; size?: number }) {
  const ini = name.split(" ").map((p) => p[0]).slice(0, 2).join("");
  return <div style={{ width: size, height: size }} className="grid shrink-0 place-items-center rounded-full bg-leaf font-serif font-bold text-paper">{ini}</div>;
}

export function Photos({ photos, onOpen }: { photos: string[]; onOpen?: (src: string) => void }) {
  if (!photos.length) return <p className="text-sm text-ink-soft">No photos uploaded.</p>;
  return (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
      {photos.map((p, i) => (
        <button key={i} type="button" onClick={() => onOpen?.(p)} className="aspect-[4/3] overflow-hidden rounded-xl border border-ink/10">
          <img src={p} alt={`Problem photo ${i + 1}`} className="size-full object-cover" />
        </button>
      ))}
    </div>
  );
}

export function Lightbox({ src, onClose }: { src: string | null; onClose: () => void }) {
  if (!src) return null;
  return (
    <div role="dialog" onClick={onClose} className="fixed inset-0 z-50 grid place-items-center bg-ink-deep/85 p-4">
      <img src={src} alt="Problem photo" className="max-h-[85vh] max-w-full rounded-xl" />
    </div>
  );
}

export function Toast({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-ink px-4 py-2.5 text-sm text-paper shadow-lg">{msg}</div>;
}
export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const show = (m: string) => { setMsg(m); setTimeout(() => setMsg(null), 2200); };
  return { msg, show };
}

export function MapPlaceholder() {
  return (
    <div className="relative h-48 overflow-hidden rounded-2xl border border-ink/10 bg-leaf-tint sm:h-60">
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(var(--color-paper) 1px, transparent 1px), linear-gradient(90deg, var(--color-paper) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <div className="absolute left-[25%] top-[60%] text-2xl">🧰</div>
      <div className="absolute left-[70%] top-[28%] text-2xl">🏠</div>
      <span className="absolute bottom-2 right-3 rounded bg-paper/90 px-2 py-0.5 text-[11px] text-ink-soft">Map preview · live GPS not connected</span>
    </div>
  );
}
