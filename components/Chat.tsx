"use client";
import { useState } from "react";
import { API } from "@/lib/api";

export default function Chat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ me: boolean; text: string }[]>([]);
  const [loading, setLoading] = useState(false);

  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const text = String(new FormData(form).get("message")).trim();
    if (!text) return;
    form.reset();
    setMessages((m) => [...m, { me: true, text }]);
    setLoading(true);
    try {
      const res = await fetch(`${API}/assistant/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const json = await res.json();
      setMessages((m) => [...m, { me: false, text: json.reply || json.message }]);
    } catch {
      setMessages((m) => [...m, { me: false, text: "Could not reach the assistant." }]);
    }
    setLoading(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-20">
      {open && (
        <div className="card mb-2 w-80 border border-base-300 bg-base-100 p-3 shadow-xl">
          <h2 className="font-bold text-primary">Bechedaw Assistant</h2>
          <div className="my-2 h-64 overflow-y-auto text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`chat ${m.me ? "chat-end" : "chat-start"}`}>
                <div className="chat-bubble whitespace-pre-wrap">{m.text}</div>
              </div>
            ))}
            {loading && <span className="loading loading-dots" />}
          </div>
          <form onSubmit={send} className="flex gap-2">
            <input name="message" placeholder="Used phone under 30000..." className="input input-sm flex-1" />
            <button disabled={loading} className="btn btn-sm btn-primary">Send</button>
          </form>
        </div>
      )}
      <button onClick={() => setOpen(!open)} className="btn btn-secondary float-right">{open ? "Close" : "Ask AI"}</button>
    </div>
  );
}