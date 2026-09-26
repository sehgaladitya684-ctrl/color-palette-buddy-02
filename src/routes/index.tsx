import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sahayak — Book verified cooperative workers" },
      { name: "description", content: "Book plumbers, electricians, caregivers and more from a worker-owned cooperative. Fair matching, live tracking, transparent pay." },
      { property: "og:title", content: "Sahayak — Cooperative local help" },
      { property: "og:description", content: "Fair wages, worker welfare and verified local help for households." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: App,
});

type ScreenId = "login" | "home" | "book" | "match" | "track" | "pay" | "earn";

const SCREENS: { id: ScreenId; num: string; label: string; sub: string; desc: string }[] = [
  { id: "login", num: "01", label: "Sign in", sub: "OTP + KYC, role select", desc: "Mobile-OTP login with Aadhaar-linked KYC for customers, workers and cooperative admins — one gate keeps the whole marketplace verified." },
  { id: "home", num: "02", label: "Home", sub: "Categories + voice search", desc: "Households browse service categories or simply speak their need in Hindi, English or a regional language — no form-filling required." },
  { id: "book", num: "03", label: "Book a service", sub: "Date, address, photo", desc: "Customers pick the service, time, address and describe the problem with an optional photo, so the right worker arrives prepared." },
  { id: "match", num: "04", label: "Fair matching", sub: "Skill · distance · workload", desc: "Fair, location-based matching balances skill fit, distance and workload spread across the cooperative — not rating alone, so work reaches everyone." },
  { id: "track", num: "05", label: "Live job tracking", sub: "Location, chat, OTP start", desc: "Real-time worker location, in-app chat/call, and an OTP-verified job start keep both sides safe and informed." },
  { id: "pay", num: "06", label: "Transparent payment", sub: "Split earnings + rating", desc: "One clear payment splits into worker earning, cooperative fee and welfare contribution — followed by a two-way rating." },
  { id: "earn", num: "07", label: "Worker passbook", sub: "Earnings, insurance, training", desc: "Every worker-member sees a running earnings ledger, insurance status, training access and welfare-fund balance — democratic ownership made visible." },
];

const CATS = [
  { ico: "🔧", name: "Plumbing", tint: "bg-leaf-tint", price: "₹250–₹400" },
  { ico: "💡", name: "Electrical", tint: "bg-turmeric-tint", price: "₹200–₹450" },
  { ico: "🧹", name: "Cleaning", tint: "bg-terracotta-tint", price: "₹300–₹600" },
  { ico: "👵", name: "Caregiving", tint: "bg-leaf-tint", price: "₹500/day+" },
  { ico: "🌱", name: "Gardening", tint: "bg-turmeric-tint", price: "₹250–₹500" },
  { ico: "🪚", name: "Carpentry", tint: "bg-terracotta-tint", price: "₹300–₹700" },
  { ico: "🚗", name: "Driving", tint: "bg-leaf-tint", price: "₹150/hr" },
  { ico: "🛠️", name: "Repair", tint: "bg-turmeric-tint", price: "₹200–₹500" },
];

const CANDIDATES = [
  { id: "RK", name: "Ramesh K.", km: 1.2, skill: 96, fair: 88, score: 91 },
  { id: "JV", name: "Jagdish V.", km: 2.1, skill: 90, fair: 79, score: 84 },
  { id: "PT", name: "Prakash T.", km: 3.4, skill: 85, fair: 74, score: 78 },
];

function App() {
  const [screen, setScreen] = useState<ScreenId>("login");
  const [category, setCategory] = useState(CATS[0]!);
  const [worker, setWorker] = useState(CANDIDATES[0]!);
  const current = SCREENS.find((s) => s.id === screen)!;
  const idx = SCREENS.findIndex((s) => s.id === screen);

  return (
    <div className="min-h-screen bg-ink font-sans text-paper antialiased">
      <div className="mx-auto flex min-h-screen max-w-[1240px] flex-col lg:h-dvh lg:flex-row">
        {/* Left panel (desktop) */}
        <aside className="no-scrollbar hidden flex-col overflow-y-auto border-r border-paper/20 p-11 lg:flex lg:w-[340px] lg:p-8 xl:w-[420px] xl:p-11">
          <span className="w-fit rounded-sm border border-turmeric/45 px-2.5 py-1 font-mono text-xs text-turmeric">PS ID · SIH26089</span>
          <h1 className="mt-4 mb-1 font-serif text-[44px] font-bold tracking-tight">
            SAHAYAK<em className="font-medium text-turmeric">.</em>
          </h1>
          <p className="mb-7 max-w-[34ch] text-[14.5px] leading-relaxed text-paper/70">
            A cooperative-owned marketplace connecting verified local workers with households — fair wages, worker welfare, democratic ownership.
          </p>
          <p className="mb-7 border-t border-paper/20 pt-3 text-[12.5px] text-paper/55">
            Seva · Sahyog · Samriddh Samaj — Service · Cooperation · Prosperous Society
          </p>
          <nav className="mb-8 flex flex-col gap-0.5">
            {SCREENS.map((s) => (
              <button
                key={s.id}
                onClick={() => setScreen(s.id)}
                className={`flex items-baseline gap-3.5 rounded px-2.5 py-3 text-left transition-colors ${
                  screen === s.id ? "bg-turmeric/10 text-paper" : "text-paper/60 hover:text-paper"
                }`}
              >
                <span className={`min-w-4 font-mono text-xs ${screen === s.id ? "text-turmeric" : "text-paper/35"}`}>{s.num}</span>
                <span>
                  <span className="block text-[15px] font-medium">{s.label}</span>
                  <span className="mt-0.5 block text-[11.5px] text-paper/40">{s.sub}</span>
                </span>
              </button>
            ))}
          </nav>
          <div className="mt-auto border-t border-paper/20 pt-5">
            <span className="font-mono text-[11px] tracking-wide text-turmeric">ON SCREEN</span>
            <p className="mt-2 text-sm leading-relaxed text-paper/80">{current.desc}</p>
          </div>
        </aside>

        {/* Stage */}
        <main className="relative flex flex-1 flex-col items-center justify-center bg-ink-soft lg:p-10"
          style={{ backgroundImage: "radial-gradient(circle at 30% 20%, color-mix(in oklab, var(--color-turmeric) 10%, transparent), transparent 45%), radial-gradient(circle at 80% 80%, color-mix(in oklab, var(--color-leaf) 18%, transparent), transparent 50%)" }}
        >
          {/* Mobile step pills */}
          <div className="no-scrollbar flex w-full gap-2 overflow-x-auto bg-ink px-4 py-2.5 lg:hidden">
            {SCREENS.map((s) => (
              <button key={s.id} onClick={() => setScreen(s.id)}
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${screen === s.id ? "bg-turmeric text-ink" : "bg-paper/10 text-paper/70"}`}>
                {s.num} {s.label}
              </button>
            ))}
          </div>
          <div className="relative flex w-full flex-1 flex-col overflow-hidden bg-paper text-ink lg:h-[min(780px,calc(100dvh-150px))] lg:min-h-[440px] lg:w-[min(375px,100%)] lg:flex-none lg:rounded-[34px] lg:border-8 lg:border-ink-deep lg:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
            <div className="absolute left-1/2 top-0 z-50 hidden h-[22px] w-[130px] -translate-x-1/2 rounded-b-[14px] bg-ink-deep lg:block" />
            <div key={screen} className="screen-in no-scrollbar flex flex-1 flex-col overflow-y-auto">
              {screen === "login" && <Login onDone={() => setScreen("home")} />}
              {screen === "home" && <Home go={setScreen} onPick={(c) => { setCategory(c); setScreen("book"); }} />}
              {screen === "book" && <Book cat={category} back={() => setScreen("home")} onFind={() => setScreen("match")} />}
              {screen === "match" && <Match back={() => setScreen("book")} onConfirm={(w) => { setWorker(w); setScreen("track"); }} />}
              {screen === "track" && <Track w={worker} onDone={() => setScreen("pay")} />}
              {screen === "pay" && <Pay w={worker} onDone={() => setScreen("earn")} />}
              {screen === "earn" && <Earn go={setScreen} />}
            </div>
          </div>
          <div className="hidden items-center gap-3 pt-5 lg:flex">
            <button disabled={idx === 0} onClick={() => setScreen(SCREENS[idx - 1]!.id)} className="rounded-full border border-paper/25 px-4 py-1.5 text-sm text-paper/80 hover:bg-paper/10 disabled:opacity-30">‹ Prev</button>
            <span className="font-mono text-xs text-paper/50">{current.num} / 07</span>
            <button disabled={idx === SCREENS.length - 1} onClick={() => setScreen(SCREENS[idx + 1]!.id)} className="rounded-full border border-paper/25 px-4 py-1.5 text-sm text-paper/80 hover:bg-paper/10 disabled:opacity-30">Next ›</button>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------- shared ---------- */
function PrimaryBtn({ children, onClick, disabled }: { children: ReactNode; onClick?: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className="w-full rounded-xl bg-leaf py-3.5 text-[15px] font-semibold text-paper shadow-sm transition active:scale-[0.98] hover:bg-leaf-deep disabled:cursor-not-allowed disabled:opacity-40">
      {children}
    </button>
  );
}
function TopBar({ title, back, right }: { title: ReactNode; back?: () => void; right?: ReactNode }) {
  return (
    <div className="sticky top-0 z-10 flex items-center gap-3 bg-paper/95 px-5 pb-3 pt-4 backdrop-blur lg:pt-9">
      {back && (
        <button onClick={back} aria-label="Back" className="grid size-8 place-items-center rounded-full border border-ink/15 text-lg hover:bg-paper-dim">‹</button>
      )}
      <div className="flex-1 font-serif text-xl font-bold tracking-tight">{title}</div>
      {right}
    </div>
  );
}
function SectionTitle({ children }: { children: ReactNode }) {
  return <div className="mx-5 mb-2.5 mt-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-leaf-deep">{children}</div>;
}
function BottomNav({ items }: { items: { ico: string; label: string; on?: boolean; onClick?: () => void }[] }) {
  return (
    <div className="sticky bottom-0 mt-auto grid grid-cols-4 border-t border-ink/15 bg-paper py-2">
      {items.map((i) => (
        <button key={i.label} onClick={i.onClick} className={`flex flex-col items-center gap-0.5 text-lg ${i.on ? "text-leaf" : "opacity-60 hover:opacity-100"}`}>
          {i.ico}<span className={`text-[10.5px] font-medium ${i.on ? "text-leaf" : "text-ink-soft"}`}>{i.label}</span>
        </button>
      ))}
    </div>
  );
}

/* ---------- 1. Login ---------- */
function Login({ onDone }: { onDone: () => void }) {
  const [role, setRole] = useState("Customer");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [sent, setSent] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const phoneOk = phone.replace(/\D/g, "").length === 10;
  const otpOk = otp.every((d) => d);

  const setDigit = (i: number, v: string) => {
    const d = v.replace(/\D/g, "").slice(-1);
    const next = [...otp]; next[i] = d; setOtp(next);
    if (d && i < 3) refs.current[i + 1]?.focus();
  };

  return (
    <div className="flex flex-1 flex-col" style={{ background: "linear-gradient(180deg, var(--color-leaf-deep) 0%, var(--color-leaf) 42%, var(--color-paper) 42%)" }}>
      <div className="px-7 pt-12 text-paper lg:pt-14">
        <div className="mb-4 grid size-[52px] place-items-center rounded-xl border border-paper/35 bg-paper/15 font-serif text-2xl font-bold">स</div>
        <h1 className="mb-1.5 font-serif text-3xl font-semibold">Sahayak</h1>
        <p className="text-[13.5px] leading-relaxed text-paper/80">Sign in to book verified, cooperative-owned local help — or join as a worker-member.</p>
      </div>
      <div className="mx-4 mb-6 mt-6 rounded-2xl bg-paper p-5 shadow-[0_10px_30px_-12px_rgba(28,43,52,0.35)]">
        <div className="mb-5 grid grid-cols-3 gap-1 rounded-xl bg-paper-dim p-1">
          {["Customer", "Worker", "Co-op Admin"].map((r) => (
            <button key={r} onClick={() => setRole(r)}
              className={`rounded-lg py-2 text-xs font-semibold transition ${role === r ? "bg-leaf text-paper shadow" : "text-ink-soft hover:bg-paper"}`}>{r}</button>
          ))}
        </div>
        <label className="mb-1.5 block text-xs font-semibold text-ink-soft">Mobile number</label>
        <div className="flex items-center rounded-xl border border-ink/15 bg-paper focus-within:border-leaf focus-within:ring-2 focus-within:ring-leaf/20">
          <span className="border-r border-ink/15 px-3 font-mono text-sm text-ink-soft">+91</span>
          <input inputMode="numeric" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
            placeholder="10-digit number" className="w-full bg-transparent px-3 py-3 text-[15px] outline-none placeholder:text-ink/35" />
        </div>
        {!sent ? (
          <div className="mt-4">
            <PrimaryBtn disabled={!phoneOk} onClick={() => { setSent(true); setTimeout(() => refs.current[0]?.focus(), 50); }}>Send OTP</PrimaryBtn>
          </div>
        ) : (
          <>
            <div className="mb-1.5 mt-4 flex justify-between text-xs font-semibold text-ink-soft">
              <span>Enter OTP</span>
              <button onClick={() => setOtp(["4", "7", "2", "1"])} className="text-leaf underline-offset-2 hover:underline">Autofill demo</button>
            </div>
            <div className="flex gap-2.5">
              {otp.map((d, i) => (
                <input key={i} ref={(el) => { refs.current[i] = el; }} inputMode="numeric" value={d}
                  onChange={(e) => setDigit(i, e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Backspace" && !d && i > 0) refs.current[i - 1]?.focus(); }}
                  className={`h-12 w-full rounded-xl border text-center font-mono text-lg outline-none transition focus:border-leaf focus:ring-2 focus:ring-leaf/20 ${d ? "border-leaf bg-leaf-tint" : "border-ink/15"}`} />
              ))}
            </div>
          </>
        )}
        <div className="my-4 rounded-xl bg-turmeric-tint p-3 text-xs leading-relaxed text-ink-soft">🛡️ Aadhaar-linked KYC verifies every worker and customer before they can book or accept jobs — keeping the cooperative trusted.</div>
        {sent && <PrimaryBtn disabled={!otpOk} onClick={onDone}>Verify & continue</PrimaryBtn>}
        <button onClick={onDone} className="mt-3 w-full text-center text-xs text-ink-soft/70 hover:text-leaf">Skip for demo →</button>
      </div>
    </div>
  );
}

/* ---------- 2. Home ---------- */
function Home({ go, onPick }: { go: (s: ScreenId) => void; onPick: (c: (typeof CATS)[number]) => void }) {
  const [q, setQ] = useState("");
  const [listening, setListening] = useState(false);
  const [lang, setLang] = useState("EN");
  const list = CATS.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (!listening) return;
    const t = setTimeout(() => { setListening(false); setQ("Plumb"); }, 1800);
    return () => clearTimeout(t);
  }, [listening]);

  return (
    <>
      <TopBar title={<>Sahayak<span className="text-terracotta">.</span></>}
        right={<button onClick={() => setLang(lang === "EN" ? "हिं" : "EN")} className="rounded-full border border-ink/15 px-2.5 py-1 font-mono text-[10.5px] text-ink-soft hover:bg-paper-dim">🌐 {lang} ⇄</button>} />
      <div className="mx-5 flex items-center gap-2 rounded-xl border border-ink/15 bg-paper px-3.5 focus-within:border-leaf">
        <span>🔍</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder='Search a service — "plumber"' className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-ink/40" />
        {q && <button onClick={() => setQ("")} className="text-ink/40">✕</button>}
      </div>
      <button onClick={() => setListening(true)} className="mx-5 mt-3 flex items-center justify-between rounded-2xl bg-leaf-deep p-4 text-left text-paper transition hover:bg-leaf">
        <div>
          <div className="font-serif text-lg font-semibold">{listening ? "Listening…" : "Book by speaking"}</div>
          <div className="text-xs text-paper/70">{listening ? "Try: “Mujhe plumber chahiye”" : "Say it in Hindi, English or your language"}</div>
        </div>
        <span className="relative grid size-12 place-items-center rounded-full bg-turmeric text-xl">
          {listening && <span className="radar-pulse absolute inset-0 rounded-full bg-turmeric" />}
          <span className="relative">🎤</span>
        </span>
      </button>
      <SectionTitle>Services</SectionTitle>
      <div className="grid grid-cols-4 gap-y-4 px-4">
        {list.map((c) => (
          <button key={c.name} onClick={() => onPick(c)} className="group flex flex-col items-center gap-1.5 text-[11.5px] font-medium">
            <span className={`grid size-14 place-items-center rounded-2xl text-2xl transition group-hover:-translate-y-0.5 group-hover:shadow-md ${c.tint}`}>{c.ico}</span>
            {c.name}
          </button>
        ))}
        {list.length === 0 && <p className="col-span-4 py-4 text-center text-sm text-ink-soft/70">No service found for “{q}”.</p>}
      </div>
      <SectionTitle>Verified workers near New Delhi</SectionTitle>
      <div className="no-scrollbar flex gap-3 overflow-x-auto px-5 pb-5">
        {[["RK", "Ramesh K.", "Plumber · 6 yrs"], ["SD", "Sunita D.", "Caregiver · 4 yrs"], ["MA", "Manoj A.", "Electrician · 8 yrs"]].map(([a, n, s]) => (
          <div key={a} className="w-36 shrink-0 rounded-2xl border border-ink/15 bg-paper p-3.5">
            <div className="mb-2 grid size-11 place-items-center rounded-full bg-leaf font-semibold text-paper">{a}</div>
            <div className="text-sm font-semibold">{n}</div>
            <div className="text-xs text-ink-soft/80">{s}</div>
            <div className="mt-2 inline-block rounded-full bg-leaf-tint px-2 py-0.5 text-[10px] font-semibold text-leaf-deep">✓ Co-op member</div>
          </div>
        ))}
      </div>
      <BottomNav items={[
        { ico: "🏠", label: "Home", on: true },
        { ico: "📋", label: "Bookings", onClick: () => go("track") },
        { ico: "💬", label: "Chat", onClick: () => go("track") },
        { ico: "👤", label: "Profile", onClick: () => go("earn") },
      ]} />
    </>
  );
}

/* ---------- 3. Book ---------- */
function Book({ cat, back, onFind }: { cat: (typeof CATS)[number]; back: () => void; onFind: () => void }) {
  const slots = ["Now", "Today 4 PM", "Today 6 PM", "Tomorrow 10 AM"];
  const [slot, setSlot] = useState(slots[1]!);
  const [addr, setAddr] = useState("B-14, Sector 22, Gurugram");
  const [desc, setDesc] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  return (
    <>
      <TopBar title={`Book ${cat.name}`} back={back} />
      <div className="mx-5 flex items-center gap-3.5 rounded-2xl bg-paper-dim p-4">
        <span className={`grid size-12 place-items-center rounded-xl text-2xl ${cat.tint}`}>{cat.ico}</span>
        <div>
          <div className="font-semibold">{cat.name}</div>
          <div className="text-xs text-ink-soft/80">Est. 45–60 min · {cat.price}</div>
        </div>
      </div>
      <SectionTitle>When</SectionTitle>
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-5">
        {slots.map((s) => (
          <button key={s} onClick={() => setSlot(s)} className={`shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${slot === s ? "border-leaf bg-leaf text-paper" : "border-ink/15 hover:bg-paper-dim"}`}>{s}</button>
        ))}
      </div>
      <SectionTitle>Address</SectionTitle>
      <input value={addr} onChange={(e) => setAddr(e.target.value)} className="mx-5 rounded-xl border border-ink/15 bg-paper px-3.5 py-3 text-sm outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/20" />
      <SectionTitle>Describe the problem</SectionTitle>
      <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={3} placeholder="e.g. Pipe leaking under kitchen sink since morning…"
        className="mx-5 resize-none rounded-xl border border-ink/15 bg-paper px-3.5 py-3 text-sm outline-none placeholder:text-ink/40 focus:border-leaf focus:ring-2 focus:ring-leaf/20" />
      <label className="mx-5 mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-ink/25 py-3.5 text-sm text-ink-soft hover:bg-paper-dim">
        {photo ? <><img src={photo} alt="Problem" className="size-10 rounded-lg object-cover" /> Photo added · change</> : "📷 Add a photo of the problem"}
        <input type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(URL.createObjectURL(f)); }} />
      </label>
      <div className="mx-5 mt-4 rounded-xl border-l-4 border-turmeric bg-turmeric-tint p-3 text-xs leading-relaxed text-ink-soft">⚖️ We match you with a worker using skill fit, distance and fair workload spread — not just ratings alone.</div>
      <div className="mt-auto p-5"><PrimaryBtn disabled={!addr.trim()} onClick={onFind}>Find a worker</PrimaryBtn></div>
    </>
  );
}

/* ---------- 4. Match ---------- */
function Match({ back, onConfirm }: { back: () => void; onConfirm: (w: (typeof CANDIDATES)[number]) => void }) {
  const [loading, setLoading] = useState(true);
  const [sel, setSel] = useState(CANDIDATES[0]!);
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1600); return () => clearTimeout(t); }, []);
  const dots = [{ t: 12, l: 100 }, { t: 90, l: 8 }, { t: 150, l: 150 }];
  return (
    <>
      <TopBar title={loading ? "Matching you fairly…" : "Your best matches"} back={back} />
      <div className="relative mx-auto my-3 size-[210px]">
        {[210, 140, 70].map((s) => (
          <div key={s} className="absolute rounded-full border border-leaf/30" style={{ width: s, height: s, top: (210 - s) / 2, left: (210 - s) / 2 }} />
        ))}
        {loading && <div className="radar-pulse absolute inset-0 rounded-full bg-leaf/15" />}
        <div className="absolute left-[97px] top-[97px] size-4 rounded-full border-4 border-paper bg-terracotta shadow" />
        {!loading && CANDIDATES.map((c, i) => (
          <button key={c.id} onClick={() => setSel(c)} style={{ top: dots[i]!.t, left: dots[i]!.l }}
            className={`screen-in absolute grid size-9 place-items-center rounded-full font-mono text-xs font-semibold shadow transition ${sel.id === c.id ? "scale-110 bg-turmeric text-ink" : "bg-leaf text-paper"}`}>{c.score}</button>
        ))}
      </div>
      <p className="px-5 text-center text-xs text-ink-soft/80">Balancing skill fit, distance & cooperative workload</p>
      <div className="mt-4 flex flex-col gap-2.5 px-5">
        {loading ? [0, 1, 2].map((i) => <div key={i} className="h-[68px] animate-pulse rounded-2xl bg-paper-dim" />) :
          CANDIDATES.map((c) => (
            <button key={c.id} onClick={() => setSel(c)}
              className={`flex items-center gap-3 rounded-2xl border p-3 text-left transition ${sel.id === c.id ? "border-leaf bg-leaf-tint ring-2 ring-leaf/20" : "border-ink/15 hover:bg-paper-dim"}`}>
              <span className="grid size-10 place-items-center rounded-full bg-leaf text-sm font-semibold text-paper">{c.id}</span>
              <span className="flex-1">
                <span className="block text-sm font-semibold">{c.name} — {c.km} km</span>
                <span className="mt-1 flex gap-1.5">
                  <span className="rounded bg-paper px-1.5 py-0.5 font-mono text-[9.5px] text-leaf-deep">SKILL {c.skill}%</span>
                  <span className="rounded bg-paper px-1.5 py-0.5 font-mono text-[9.5px] text-terracotta">FAIRNESS {c.fair}%</span>
                </span>
              </span>
              <span className="font-serif text-2xl font-bold text-leaf-deep">{c.score}</span>
            </button>
          ))}
      </div>
      <div className="mt-auto p-5"><PrimaryBtn disabled={loading} onClick={() => onConfirm(sel)}>Confirm {sel.name}</PrimaryBtn></div>
    </>
  );
}

/* ---------- 5. Track ---------- */
function Track({ w, onDone }: { w: (typeof CANDIDATES)[number]; onDone: () => void }) {
  const [stage, setStage] = useState(2);
  const [eta, setEta] = useState(8);
  const [chat, setChat] = useState(false);
  useEffect(() => {
    if (stage !== 2) return;
    const t = setInterval(() => setEta((e) => (e > 1 ? e - 1 : e)), 1500);
    return () => clearInterval(t);
  }, [stage]);
  const steps = [
    ["Booking confirmed", "4:02 PM"], [`Worker assigned — ${w.name}`, "4:03 PM"], ["On the way", "Live location shared"],
    ["Job started — OTP verified", "Share OTP 7431 on arrival"], ["Completed & paid", "Pending"],
  ];
  const pct = Math.min(100, ((8 - eta) / 7) * 100);
  return (
    <>
      <TopBar title={stage < 3 ? `${w.name.split(" ")[0]} is on the way` : stage === 3 ? "Job in progress" : "Job complete"} />
      <div className="relative mx-5 h-44 overflow-hidden rounded-2xl bg-leaf-tint"
        style={{ backgroundImage: "linear-gradient(color-mix(in oklab, var(--color-leaf) 10%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, var(--color-leaf) 10%, transparent) 1px, transparent 1px)", backgroundSize: "24px 24px" }}>
        <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M15 75 Q 40 70 45 50 T 78 25" fill="none" stroke="var(--color-leaf)" strokeWidth="1.2" strokeDasharray="3 2" />
        </svg>
        <div className="absolute size-4 rounded-full border-2 border-paper bg-turmeric shadow transition-all duration-1000"
          style={{ left: `calc(${15 + pct * 0.63}% - 8px)`, top: `calc(${75 - pct * 0.5}% - 8px)` }} />
        <div className="absolute left-[78%] top-[25%] size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper bg-terracotta" />
        <div className="absolute bottom-3 left-3 rounded-full bg-ink px-3 py-1 font-mono text-[11px] text-paper">
          {stage < 3 ? `ETA ${eta} min · ${(eta * 0.14).toFixed(1)} km` : "Arrived"}
        </div>
      </div>
      <div className="mx-5 mt-5">
        {steps.map(([a, b], i) => (
          <div key={a} className="relative flex gap-3 pb-4 last:pb-0">
            {i < steps.length - 1 && <div className={`absolute left-[7px] top-4 h-full w-0.5 ${i < stage ? "bg-leaf" : "bg-ink/15"}`} />}
            <div className={`relative z-10 mt-0.5 size-4 shrink-0 rounded-full border-2 ${i < stage ? "border-leaf bg-leaf" : i === stage ? "border-turmeric bg-paper ring-4 ring-turmeric/25" : "border-ink/25 bg-paper"}`} />
            <div>
              <div className={`text-sm font-semibold ${i > stage ? "text-ink/45" : ""}`}>{a}</div>
              <div className="text-xs text-ink-soft/70">{b}</div>
            </div>
          </div>
        ))}
      </div>
      {chat && (
        <div className="screen-in mx-5 mt-4 rounded-2xl bg-paper-dim p-3 text-sm">
          <div className="mb-1 w-fit rounded-xl rounded-bl-sm bg-paper px-3 py-2">Namaste! Reaching in {eta} min 🙏</div>
          <div className="ml-auto w-fit rounded-xl rounded-br-sm bg-leaf px-3 py-2 text-paper">Okay, gate 2 please.</div>
        </div>
      )}
      <div className="mx-5 mt-4 grid grid-cols-3 gap-2">
        <button onClick={() => setChat(!chat)} className="rounded-xl border border-ink/15 py-2.5 text-xs font-semibold hover:bg-paper-dim">💬 Chat</button>
        <a href="tel:0000000000" className="rounded-xl border border-ink/15 py-2.5 text-center text-xs font-semibold hover:bg-paper-dim">📞 Call</a>
        <div className="rounded-xl bg-turmeric-tint py-2.5 text-center font-mono text-xs font-semibold">🔑 7431</div>
      </div>
      <div className="mt-auto p-5">
        {stage < 4 ? (
          <PrimaryBtn onClick={() => { setStage(stage + 1); if (stage === 2) setEta(1); }}>
            {stage === 2 ? "Worker arrived — verify OTP" : "Mark job complete"}
          </PrimaryBtn>
        ) : <PrimaryBtn onClick={onDone}>Proceed to payment</PrimaryBtn>}
      </div>
    </>
  );
}

/* ---------- 6. Pay ---------- */
function Pay({ w, onDone }: { w: (typeof CANDIDATES)[number]; onDone: () => void }) {
  const [method, setMethod] = useState("UPI");
  const [stars, setStars] = useState(5);
  const [paid, setPaid] = useState(false);
  const rows = [
    ["Service charge", "Leak repair, 50 min", "₹320"],
    ["Worker earning", `86% direct to ${w.name.split(" ")[0]}`, "₹275"],
    ["Cooperative fee", "Platform upkeep, 9%", "₹29"],
    ["Welfare contribution", "Insurance & fund, 5%", "₹16"],
  ];
  if (paid) return (
    <div className="screen-in flex flex-1 flex-col items-center justify-center p-8 text-center">
      <div className="mb-4 grid size-20 place-items-center rounded-full bg-leaf text-4xl text-paper">✓</div>
      <h2 className="font-serif text-2xl font-bold">Paid ₹320</h2>
      <p className="mt-2 text-sm text-ink-soft/80">₹275 has reached {w.name} and ₹16 went to the welfare fund. Thank you for rating {stars}★.</p>
      <div className="mt-8 w-full"><PrimaryBtn onClick={onDone}>See worker's passbook</PrimaryBtn></div>
    </div>
  );
  return (
    <>
      <TopBar title={`Job complete — pay ${w.name.split(" ")[0]}`} />
      <div className="mx-5 overflow-hidden rounded-2xl border border-ink/15">
        <div className="flex justify-between bg-leaf-deep px-4 py-3 text-paper">
          <span className="font-serif font-semibold">Digital Passbook</span>
          <span className="font-mono text-[11px] text-turmeric">JOB #SK-22981</span>
        </div>
        {rows.map(([a, b, c]) => (
          <div key={a} className="flex items-center justify-between border-b border-dashed border-ink/15 px-4 py-2.5">
            <span className="text-sm font-medium">{a}<span className="block text-[11px] font-normal text-ink-soft/70">{b}</span></span>
            <span className="font-mono text-sm">{c}</span>
          </div>
        ))}
        <div className="flex justify-between bg-paper-dim px-4 py-3 font-semibold"><span>Total payable</span><span className="font-mono">₹320</span></div>
      </div>
      <SectionTitle>Pay with</SectionTitle>
      <div className="mx-5 grid grid-cols-3 gap-2">
        {["UPI", "Card", "Cash"].map((m) => (
          <button key={m} onClick={() => setMethod(m)} className={`rounded-xl border py-2.5 text-sm font-semibold transition ${method === m ? "border-leaf bg-leaf-tint text-leaf-deep ring-2 ring-leaf/20" : "border-ink/15 hover:bg-paper-dim"}`}>{m}</button>
        ))}
      </div>
      <SectionTitle>Rate {w.name.split(" ")[0]}</SectionTitle>
      <div className="mx-5 flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} onClick={() => setStars(n)} aria-label={`${n} stars`} className={`text-3xl transition hover:scale-110 ${n <= stars ? "text-turmeric" : "text-ink/20"}`}>★</button>
        ))}
      </div>
      <div className="mt-auto p-5"><PrimaryBtn onClick={() => setPaid(true)}>Pay ₹320 via {method} & submit rating</PrimaryBtn></div>
    </>
  );
}

/* ---------- 7. Earn ---------- */
function Earn({ go }: { go: (s: ScreenId) => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const items = [
    ["🩺", "Health insurance", "Active · cooperative-enrolled", "ok", "Covers ₹2 lakh per year for you and family. Card no. CO-88213."],
    ["🎓", "Skill training — advanced plumbing", "Next session: 20 Sep", "ok", "3-day certified course at Sector 14 centre. Seat reserved."],
    ["🏦", "Welfare fund balance", "₹9,240 saved this year", "ok", "Withdraw up to 50% for emergencies with one tap approval."],
    ["⚖️", "Grievance & disputes", "0 open · 2 resolved", "warn", "Raise an issue — reviewed by elected co-op members within 48h."],
  ];
  const week = [520, 780, 640, 900, 610, 820, 590];
  return (
    <>
      <TopBar title="Ramesh's Passbook" />
      <div className="mx-5 rounded-2xl bg-leaf-deep p-5 text-paper">
        <div className="text-xs text-paper/70">This week's earnings</div>
        <div className="font-serif text-4xl font-bold">₹4,860</div>
        <div className="mt-3 flex h-12 items-end gap-1.5">
          {week.map((v, i) => <div key={i} className="flex-1 rounded-t bg-turmeric/80" style={{ height: `${(v / 900) * 100}%` }} />)}
        </div>
        <div className="mt-4 grid grid-cols-3 border-t border-paper/20 pt-3 text-[11px] text-paper/70">
          {[["14", "Jobs done"], ["4.9★", "Rating"], ["₹740", "Welfare fund"]].map(([a, b]) => (
            <div key={b}><b className="block text-base text-paper">{a}</b>{b}</div>
          ))}
        </div>
      </div>
      <SectionTitle>Worker welfare</SectionTitle>
      <div className="mx-5 mb-5 flex flex-col gap-2">
        {items.map(([ico, t, s, st, more]) => (
          <button key={t} onClick={() => setOpen(open === t ? null : t ?? null)} className="rounded-2xl border border-ink/15 p-3 text-left transition hover:bg-paper-dim">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-paper-dim text-lg">{ico}</span>
              <span className="flex-1"><span className="block text-sm font-semibold">{t}</span><span className="text-xs text-ink-soft/70">{s}</span></span>
              <span className={`size-2.5 rounded-full ${st === "ok" ? "bg-leaf" : "bg-turmeric"}`} />
            </div>
            {open === t && <p className="screen-in mt-2 pl-[52px] text-xs leading-relaxed text-ink-soft">{more}</p>}
          </button>
        ))}
      </div>
      <BottomNav items={[
        { ico: "📋", label: "Jobs", onClick: () => go("track") },
        { ico: "💰", label: "Earnings", on: true },
        { ico: "🎓", label: "Training", onClick: () => setOpen("Skill training — advanced plumbing") },
        { ico: "👤", label: "Logout", onClick: () => go("login") },
      ]} />
    </>
  );
}
