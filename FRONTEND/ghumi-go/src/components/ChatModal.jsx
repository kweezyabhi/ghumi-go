import { useState } from "react";
import {
  X,
  Send,
  MessageCircle,
} from "lucide-react";

export default function ChatModal({
  bike,
  onClose,
}) {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "owner",
      text: `Hi! Yes, my ${bike?.make_model} is available.`,
    },
    {
      id: 2,
      sender: "me",
      text: "Great! Is pickup available near the hostel?",
    },
    {
      id: 3,
      sender: "owner",
      text: "Yes, you can pick it up from the listed location.",
    },
  ]);

  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "me",
        text: message.trim(),
      },
    ]);

    setMessage("");
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="flex h-[80vh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border border-slate-800 bg-slate-950 sm:h-[650px] sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-slate-800 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-400 text-slate-950">
              <MessageCircle size={19} />
            </div>

            <div>
              <p className="font-bold text-white">
                {bike?.owner?.name}
              </p>

              <p className="text-xs text-emerald-400">
                Usually responds quickly
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 hover:bg-slate-900"
          >
            <X />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender === "me"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  msg.sender === "me"
                    ? "rounded-br-md bg-cyan-400 text-slate-950"
                    : "rounded-bl-md bg-slate-800 text-slate-200"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 p-3">
          <div className="flex gap-2">
            <input
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  sendMessage();
                }
              }}
              placeholder="Type a message..."
              className="min-w-0 flex-1 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-cyan-400"
            />

            <button
              onClick={sendMessage}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400 text-slate-950"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}