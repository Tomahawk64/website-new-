import React, { useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { api } from "@/lib/api";
import useLocalStorage from "@/hooks/useLocalStorage";
import { useLanguage } from "@/context/LanguageContext";

export default function ChatWidget() {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [sessionId, setSessionId] = useLocalStorage("rgc_chat_session", null);
  const [messages, setMessages] = useLocalStorage("rgc_chat_messages", []);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [suggested, setSuggested] = useState([]);
  const listRef = useRef(null);

  const starter = useMemo(
    () =>
      language === "en"
        ? "Ask about services, hiring, or a consultation."
        : "सेवाओं, भर्ती, या कंसल्टेशन के बारे में पूछें।",
    [language]
  );

  async function send(text) {
    const trimmed = (text || "").trim();
    if (!trimmed) return;

    setSending(true);
    setSuggested([]);

    const nextMessages = [...messages, { role: "user", text: trimmed, at: Date.now() }];
    setMessages(nextMessages);

    try {
      const res = await api.chat({ message: trimmed, session_id: sessionId, language });
      setSessionId(res.session_id);
      setSuggested(res.suggested_actions || []);
      setMessages([...nextMessages, { role: "assistant", text: res.response, at: Date.now() }]);
      setInput("");
      requestAnimationFrame(() => {
        if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
      });
    } catch (err) {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          text:
            (language === "en" ? "Sorry — something went wrong." : "क्षमा करें — कुछ गलत हुआ।") +
            (err?.message ? ` (${err.message})` : ""),
          at: Date.now(),
        },
      ]);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 h-12 w-12 rounded-full bg-[#D4AF37] text-[#0A1930] shadow-2xl border border-black/10"
        aria-label={language === "en" ? "Open assistant" : "असिस्टेंट खोलें"}
        data-testid="chat-fab"
      >
        AI
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[min(420px,calc(100vw-48px))] rounded-lg border border-white/10 bg-[#0A1930]/70 backdrop-blur-xl shadow-2xl"
          >
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <div className="font-heading tracking-tight">
                  {language === "en" ? "Reddington Assistant" : "रेडिंगटन असिस्टेंट"}
                </div>
                <div className="text-xs text-white/60">{starter}</div>
              </div>
              <Button
                variant="ghost"
                onClick={() => setOpen(false)}
                data-testid="chat-close"
                aria-label={language === "en" ? "Close" : "बंद करें"}
              >
                ✕
              </Button>
            </div>

            <div ref={listRef} className="max-h-[360px] overflow-auto p-4 space-y-3">
              {messages.length === 0 ? (
                <div className="text-sm text-white/70">
                  {language === "en"
                    ? "Hi — I can help route you to the right service."
                    : "नमस्ते — मैं आपको सही सेवा तक पहुंचाने में मदद कर सकता हूं।"}
                </div>
              ) : null}

              {messages.map((m) => (
                <div
                  key={m.at + m.role + m.text}
                  className={
                    "text-sm leading-relaxed rounded-lg px-3 py-2 border " +
                    (m.role === "user"
                      ? "ml-8 bg-white/5 border-white/10 text-white"
                      : "mr-8 bg-[#020617]/40 border-white/10 text-white/90")
                  }
                >
                  {m.text}
                </div>
              ))}

              {suggested.length ? (
                <div className="flex flex-wrap gap-2">
                  {suggested.map((s) => (
                    <Button
                      key={s}
                      variant="secondary"
                      className="px-3 py-2 text-sm"
                      onClick={() => send(s)}
                      data-testid={`chat-suggest-${s}`}
                      disabled={sending}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              ) : null}
            </div>

            <form
              className="p-4 border-t border-white/10 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={language === "en" ? "Type your message…" : "अपना संदेश लिखें…"}
                data-testid="chat-input"
              />
              <Button type="submit" disabled={sending} data-testid="chat-send">
                {sending ? (language === "en" ? "Sending…" : "भेज रहे…") : language === "en" ? "Send" : "भेजें"}
              </Button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
