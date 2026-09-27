// Mock application state for Sahayak. All data lives in memory + sessionStorage.
// Every mutation goes through the `api` object so real backend calls can replace it later.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Role = "customer" | "worker" | "admin";
export type Session = { role: Role; name: string; phone: string; email: string };

export const SERVICES = ["Plumbing", "Electrical", "Cleaning", "Carpentry", "Gardening", "Driving", "Caregiving", "Repairs"] as const;
export const TIMELINE = ["Booking Confirmed", "Worker Assigned", "Worker Accepted", "Worker On The Way", "Worker Arrived", "Job Started", "Job Completed"];

export type Booking = {
  id: string; customer: string; phone: string; email: string; service: string; description: string;
  photos: string[]; location: string; date: string; time: string; status: number; // index into TIMELINE
  workerId?: string; amount: number; distanceKm: number; rejected?: boolean; createdAt: number;
};
export type Message = { id: string; bookingId: string; from: "customer" | "worker"; text?: string; image?: string; at: number };
export type Rate = { id: string; service: string; category: string; rate: number; extra: number; enabled: boolean };

export type Worker = {
  id: string; name: string; field: string; exp: number; km: number; availability: "Available" | "Busy" | "Offline";
  rating: number; rate: number; skill: number; fair: number; jobs: number; earnings: number; verified: boolean; member: boolean; suspended?: boolean;
};

export const WORKERS: Worker[] = [
  { id: "w1", name: "Ramesh Kumar", field: "Plumbing", exp: 8, km: 1.2, availability: "Available", rating: 4.8, rate: 350, skill: 96, fair: 88, jobs: 312, earnings: 184500, verified: true, member: true },
  { id: "w2", name: "Jagdish Verma", field: "Plumbing", exp: 5, km: 2.1, availability: "Available", rating: 4.6, rate: 300, skill: 90, fair: 94, jobs: 148, earnings: 92300, verified: true, member: true },
  { id: "w3", name: "Prakash Tiwari", field: "Electrical", exp: 11, km: 3.4, availability: "Busy", rating: 4.9, rate: 400, skill: 85, fair: 70, jobs: 420, earnings: 241000, verified: true, member: true },
  { id: "w4", name: "Sunita Devi", field: "Caregiving", exp: 6, km: 2.8, availability: "Available", rating: 4.7, rate: 500, skill: 92, fair: 90, jobs: 97, earnings: 76400, verified: true, member: true },
  { id: "w5", name: "Imran Shaikh", field: "Carpentry", exp: 3, km: 4.0, availability: "Offline", rating: 4.3, rate: 320, skill: 80, fair: 96, jobs: 41, earnings: 21800, verified: false, member: false },
];

export function matchScore(w: Worker) {
  const dist = Math.max(0, 100 - w.km * 15);
  const avail = w.availability === "Available" ? 100 : w.availability === "Busy" ? 40 : 0;
  return Math.round(w.skill * 0.3 + dist * 0.2 + avail * 0.15 + w.fair * 0.2 + (w.rating / 5) * 100 * 0.15);
}

const photoSvg = (label: string, bg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='400' height='300' fill='${bg}'/><text x='200' y='160' font-family='sans-serif' font-size='22' text-anchor='middle' fill='#1C2B34'>${label}</text></svg>`)}`;

const now = Date.now();
const SEED_BOOKINGS: Booking[] = [
  { id: "BK-1042", customer: "Rahul Sharma", phone: "9876543210", email: "rahul@example.com", service: "Plumbing", description: "Kitchen sink pipe leaking under the cabinet, water pooling on floor.", photos: [photoSvg("Leaking sink pipe", "#E9F1EC")], location: "Sector 21, Noida", date: "2026-09-28", time: "10:00", status: 1, amount: 700, distanceKm: 1.4, createdAt: now - 3600e3 },
  { id: "BK-1041", customer: "Neha Gupta", phone: "9811122233", email: "neha@example.com", service: "Plumbing", description: "Bathroom tap dripping continuously, needs washer replacement.", photos: [photoSvg("Dripping tap", "#FBEFE0")], location: "Indirapuram, Ghaziabad", date: "2026-09-28", time: "15:30", status: 1, amount: 250, distanceKm: 3.2, createdAt: now - 7200e3 },
  { id: "BK-1039", customer: "Amit Singh", phone: "9899001122", email: "amit@example.com", service: "Plumbing", description: "Water tank overflow valve broken.", photos: [], location: "Sector 50, Noida", date: "2026-09-26", time: "11:00", status: 6, workerId: "w1", amount: 500, distanceKm: 2.0, createdAt: now - 86400e3 * 2 },
];
const SEED_MESSAGES: Message[] = [
  { id: "m1", bookingId: "BK-1039", from: "customer", text: "Hi, the valve is on the terrace tank.", at: now - 86400e3 * 2 },
  { id: "m2", bookingId: "BK-1039", from: "worker", text: "Okay, I'll bring a replacement valve.", at: now - 86400e3 * 2 + 60e3 },
];
const SEED_RATES: Rate[] = [
  { id: "r1", service: "Pipe Repair", category: "Plumbing", rate: 300, extra: 50, enabled: true },
  { id: "r2", service: "Tap Repair", category: "Plumbing", rate: 250, extra: 0, enabled: true },
  { id: "r3", service: "Bathroom Leakage", category: "Plumbing", rate: 500, extra: 100, enabled: true },
  { id: "r4", service: "Fan Installation", category: "Electrical", rate: 400, extra: 50, enabled: false },
];

type State = { session: Session | null; bookings: Booking[]; messages: Message[]; rates: Rate[]; availability: Worker["availability"]; currentBookingId: string | null };
const initial: State = { session: null, bookings: SEED_BOOKINGS, messages: SEED_MESSAGES, rates: SEED_RATES, availability: "Available", currentBookingId: null };
const KEY = "sahayak-state-v1";
export const ME_WORKER_ID = "w1"; // the signed-in worker is mapped to Ramesh in mock mode

export function readSessionRole(): Role | null {
  if (typeof window === "undefined") return null;
  try { return (JSON.parse(sessionStorage.getItem(KEY) || "null") as State | null)?.session?.role ?? null; } catch { return null; }
}

function load(): State {
  try { const s = sessionStorage.getItem(KEY); return s ? { ...initial, ...JSON.parse(s) } : initial; } catch { return initial; }
}

const uid = () => Math.random().toString(36).slice(2, 9);

function useSahayakState() {
  const [state, setState] = useState<State>(initial);
  const [ready, setReady] = useState(false);
  useEffect(() => { setState(load()); setReady(true); }, []);
  useEffect(() => {
    if (!ready) return;
    try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch { /* quota: keep in memory only */ }
  }, [state, ready]);

  const up = useCallback((fn: (s: State) => State) => setState(fn), []);

  const api = useMemo(() => ({
    signIn: (session: Session) => {
      const s = { ...load(), session };
      try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ignore */ }
      setState(s);
    },
    signOut: () => up((s) => ({ ...s, session: null })),
    createBooking: (b: Omit<Booking, "id" | "status" | "createdAt" | "amount" | "distanceKm">) => {
      const id = `BK-${1043 + Math.floor(Math.random() * 900)}`;
      const booking: Booking = { ...b, id, status: 0, createdAt: Date.now(), amount: 500, distanceKm: 1.8 };
      up((s) => ({ ...s, bookings: [booking, ...s.bookings], currentBookingId: id }));
      return id;
    },
    assignWorker: (bookingId: string, workerId: string) => {
      const w = WORKERS.find((x) => x.id === workerId);
      up((s) => ({ ...s, bookings: s.bookings.map((b) => b.id === bookingId ? { ...b, workerId, status: Math.max(b.status, 1), amount: w?.rate ?? b.amount } : b) }));
    },
    setStatus: (bookingId: string, status: number) => up((s) => ({ ...s, bookings: s.bookings.map((b) => b.id === bookingId ? { ...b, status } : b) })),
    acceptJob: (bookingId: string) => up((s) => ({ ...s, bookings: s.bookings.map((b) => b.id === bookingId ? { ...b, workerId: ME_WORKER_ID, status: Math.max(b.status, 2), rejected: false } : b) })),
    rejectJob: (bookingId: string) => up((s) => ({ ...s, bookings: s.bookings.map((b) => b.id === bookingId ? { ...b, rejected: true } : b) })),
    sendMessage: (m: Omit<Message, "id" | "at">) => up((s) => ({ ...s, messages: [...s.messages, { ...m, id: uid(), at: Date.now() }] })),
    saveRate: (r: Rate) => up((s) => ({ ...s, rates: s.rates.some((x) => x.id === r.id) ? s.rates.map((x) => x.id === r.id ? r : x) : [...s.rates, r] })),
    deleteRate: (id: string) => up((s) => ({ ...s, rates: s.rates.filter((r) => r.id !== id) })),
    setAvailability: (a: Worker["availability"]) => up((s) => ({ ...s, availability: a })),
    setCurrentBooking: (id: string) => up((s) => ({ ...s, currentBookingId: id })),
    newId: uid,
  }), [up]);

  return { state, ready, api };
}

type Ctx = ReturnType<typeof useSahayakState>;
const SahayakCtx = createContext<Ctx | null>(null);
export function SahayakProvider({ children }: { children: ReactNode }) {
  const v = useSahayakState();
  return <SahayakCtx.Provider value={v}>{children}</SahayakCtx.Provider>;
}
export function useSahayak() {
  const c = useContext(SahayakCtx);
  if (!c) throw new Error("useSahayak must be used inside SahayakProvider");
  return c;
}

/** Downscale an uploaded image to a JPEG data URL so it fits in session storage. */
export function fileToDataUrl(file: File, max = 900): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result));
      img.onload = () => {
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
        c.getContext("2d")?.drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL("image/jpeg", 0.75));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export function paySplit(amount: number) {
  const fee = Math.round(amount * 0.08), welfare = Math.round(amount * 0.04);
  return { worker: amount - fee - welfare, fee, welfare, total: amount };
}
