import { useEffect, useRef, useState } from "react";
import { fileToDataUrl, useSahayak, type Booking } from "@/lib/sahayak/store";
import { Btn, Lightbox, Photos } from "./ui";

export function Chat({ booking, me, other, onCall }: { booking: Booking; me: "customer" | "worker"; other: string; onCall: () => void }) {
  const { state, api } = useSahayak();
  const [text, setText] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const msgs = state.messages.filter((m) => m.bookingId === booking.id);
  useEffect(() => { endRef.current?.scrollIntoView({ block: "nearest" }); }, [msgs.length]);

  const send = () => {
    const t = text.trim().slice(0, 1000);
    if (!t) return;
    api.sendMessage({ bookingId: booking.id, from: me, text: t });
    setText("");
    // mock auto-reply from the other side
    setTimeout(() => api.sendMessage({ bookingId: booking.id, from: me === "customer" ? "worker" : "customer", text: me === "customer" ? "Noted, thank you. I'll take care of it." : "Okay, thanks for the update!" }), 1200);
  };
  const sendImg = async (files: FileList | null) => {
    for (const f of Array.from(files ?? []).slice(0, 4)) {
      if (!f.type.startsWith("image/")) continue;
      api.sendMessage({ bookingId: booking.id, from: me, image: await fileToDataUrl(f) });
    }
  };

  return (
    <div className="flex min-h-[480px] flex-col rounded-2xl border border-ink/10">
      <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-4 py-3">
        <div className="min-w-0">
          <div className="truncate font-semibold">{other}</div>
          <div className="text-xs text-ink-soft">{booking.service} · {booking.id}</div>
        </div>
        <Btn variant="outline" onClick={onCall}>📞 Call</Btn>
      </div>
      {booking.photos.length > 0 && (
        <div className="border-b border-ink/10 bg-paper-dim/60 px-4 py-3">
          <div className="mb-2 text-xs font-semibold text-ink-soft">Customer-uploaded problem photos</div>
          <Photos photos={booking.photos} onOpen={setOpen} />
        </div>
      )}
      <div className="flex-1 space-y-2 overflow-y-auto px-4 py-4" style={{ maxHeight: 420 }}>
        {msgs.length === 0 && <p className="text-center text-sm text-ink-soft">No messages yet — say hello.</p>}
        {msgs.map((m) => (
          <div key={m.id} className={`flex ${m.from === me ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[78%] rounded-2xl px-3 py-2 text-sm ${m.from === me ? "bg-leaf text-paper" : "bg-paper-dim text-ink"}`}>
              {m.image ? <button onClick={() => setOpen(m.image!)}><img src={m.image} alt="Shared" className="max-h-48 rounded-lg" /></button> : m.text}
              <div className={`mt-0.5 text-[10px] ${m.from === me ? "text-paper/70" : "text-ink-soft"}`}>{new Date(m.at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</div>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div className="flex items-center gap-2 border-t border-ink/10 p-3">
        <label className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-ink/15 hover:bg-paper-dim" aria-label="Attach image">
          📷<input type="file" accept="image/*" multiple className="hidden" onChange={(e) => { sendImg(e.target.files); e.target.value = ""; }} />
        </label>
        <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} maxLength={1000}
          placeholder="Type a message" className="min-w-0 flex-1 rounded-xl border border-ink/15 px-3 py-2.5 text-[15px] outline-none focus:border-leaf" />
        <Btn onClick={send} disabled={!text.trim()}>Send</Btn>
      </div>
      <Lightbox src={open} onClose={() => setOpen(null)} />
    </div>
  );
}
