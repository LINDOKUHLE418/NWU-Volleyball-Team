import { useEffect, useRef, useState } from 'react';
import { useChat } from '../hooks/useChat';
import { siteConfig, isRealLink } from '../config/siteConfig';

const btn =
  'rounded-full border border-sky-400 px-4 py-2 text-sm text-sky-300 hover:bg-sky-500 hover:text-white transition';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const chat = useChat();
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat.messages, chat.step, open]);

  const hasWhatsapp = isRealLink(siteConfig.whatsappLink);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    chat.answer(text);
    setText('');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-sky-500 text-2xl shadow-lg transition hover:bg-sky-400"
      >
        {open ? '✕' : '💬'}
      </button>

      {open && (
        <div
          className="fixed bottom-24 right-5 z-50 flex h-[32rem] max-h-[75vh] w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl"
          role="dialog"
          aria-label="Chat with the NWU Volleyball Team"
        >
          <div className="bg-sky-600 px-4 py-3 font-semibold text-white">
            NWU Volleyball Team 🏐
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {chat.messages.map((m, i) => (
              <div key={i} className={m.from === 'user' ? 'text-right' : 'text-left'}>
                <div
                  className={`inline-block max-w-[85%] whitespace-pre-line rounded-2xl px-3 py-2 text-sm ${
                    m.from === 'user' ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-100'
                  }`}
                >
                  {m.text}
                </div>
                {m.whatsapp && (
                  <div className="mt-2">
                    <a
                      href={hasWhatsapp ? siteConfig.whatsappLink : undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-full bg-green-600 px-5 py-2 text-sm font-semibold text-white hover:bg-green-500"
                    >
                      Join us on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            ))}

            {chat.step === 'interest' && (
              <div className="flex flex-wrap gap-2">
                <button className={btn} onClick={() => chat.chooseInterest(true)}>Yes, I want to join</button>
                <button className={btn} onClick={() => chat.chooseInterest(false)}>No, I just want information</button>
              </div>
            )}

            {chat.step === 'info' && (
              <div className="flex flex-wrap gap-2">
                {chat.infoMenu.map((item) => (
                  <button key={item.id} className={btn} onClick={() => chat.showInfo(item.id)}>
                    {item.label}
                  </button>
                ))}
                <button className={btn} onClick={() => chat.chooseInterest(true)}>I want to join</button>
              </div>
            )}

            {chat.step === 'field' && chat.field.type === 'choice' && (
              <div className="flex flex-wrap gap-2">
                {(chat.field.key === 'position'
                  ? siteConfig.chat.positions
                  : siteConfig.chat.experienceLevels
                ).map((opt) => (
                  <button key={opt} className={btn} onClick={() => chat.answer(opt)}>{opt}</button>
                ))}
              </div>
            )}

            {chat.step === 'confirm' && (
              <div className="flex gap-2">
                <button className={btn} onClick={chat.confirm}>Confirm</button>
                <button className={btn} onClick={chat.startEdit}>Edit</button>
              </div>
            )}

            {chat.step === 'editPick' && (
              <div className="flex flex-wrap gap-2">
                {chat.fields.map((f) => (
                  <button key={f.key} className={btn} onClick={() => chat.pickEdit(f.key)}>
                    {chat.labels[f.key]}
                  </button>
                ))}
              </div>
            )}

            {chat.step === 'submitting' && <p className="text-sm text-slate-400">Submitting…</p>}

            {(chat.step === 'done' || chat.step === 'info') && (
              <button className="text-xs text-slate-400 underline" onClick={chat.restart}>
                Start over
              </button>
            )}

            <div ref={endRef} />
          </div>

          {chat.step === 'field' && chat.field.type === 'text' && (
            <form onSubmit={send} className="flex gap-2 border-t border-white/10 p-3">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type your answer…"
                className="flex-1 rounded-full bg-slate-800 px-4 py-2 text-sm text-white outline-none focus:ring-2 focus:ring-sky-400"
                autoFocus
              />
              <button type="submit" className="rounded-full bg-sky-500 px-4 text-white">➤</button>
            </form>
          )}
        </div>
      )}
    </>
  );
}