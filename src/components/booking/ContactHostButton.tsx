import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";

const input =
  "w-full rounded-lg border border-stone-300 bg-white px-3 py-2.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-900";

type Props = {
  /** Home the guest is asking about; left out for a general search question. */
  propertyName?: string;
  /** Button text; "Message host" by default. */
  label?: string;
  /** Dates the guest picked in the calendar, shown in the email if set. */
  dates?: string;
  guests?: number;
  /** Panel text; English when left out (search results). */
  t?: (en: string) => string;
  className?: string;
};

const english = (en: string) => en;

/**
 * Low-key outlined "Message host" link (booking panel and search results). Opens a short form that goes
 * to /api/contact, the same inbox as the site's contact page.
 */
export default function ContactHostButton({ propertyName, label = "Message host", dates, guests, t = english, className = "" }: Props) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const close = () => {
    setOpen(false);
    if (sent) {
      setSent(false);
      setForm({ name: "", email: "", phone: "", message: "" });
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          inquiryType: propertyName ? `Contact host – ${propertyName}` : "Contact host – search",
          ...(propertyName ? { propertyInterest: propertyName } : {}),
          ...(dates ? { dates } : {}),
          ...(dates && guests ? { guests: String(guests) } : {}),
        }),
      });
      if (!res.ok) throw new Error();
      setSent(true);
    } catch {
      setError(t("We couldn't send your message. Please email ben@acehost.ca."));
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-stone-900 ring-1 ring-stone-300 hover:bg-stone-100 ${className}`}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        {t(label)}
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t("Message host")}
          onClick={close}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-md flex-col rounded-t-2xl bg-white shadow-xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3">
              <h2 className="text-lg font-medium text-stone-900">{t("Message host")}</h2>
              <button type="button" onClick={close} className="rounded px-2 py-1 text-sm text-stone-600 hover:bg-stone-100">
                {t("Close")}
              </button>
            </div>
            {sent ? (
              <div className="px-5 py-6">
                <p className="flex items-center gap-2 font-medium text-emerald-900">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  {t("Message sent")}
                </p>
                <p className="mt-2 text-sm text-stone-600">{t("Thanks! We'll get back to you shortly.")}</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-3 overflow-y-auto px-5 py-4">
                <p className="text-sm text-stone-600">
                  <span className="block font-medium text-stone-900">
                    {[propertyName, dates].filter(Boolean).join(" · ")}
                  </span>
                  {t("Send us a message and we'll reply by email.")}
                </p>
                <input className={input} required maxLength={200} placeholder={t("Your name")} autoComplete="name" value={form.name} onChange={set("name")} />
                <input className={input} required type="email" maxLength={320} placeholder={t("Email")} autoComplete="email" value={form.email} onChange={set("email")} />
                <input className={input} required type="tel" maxLength={60} placeholder={t("Phone")} autoComplete="tel" value={form.phone} onChange={set("phone")} />
                <textarea className={`${input} min-h-[110px]`} required maxLength={10000} placeholder={t("Your message")} value={form.message} onChange={set("message")} />
                {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 px-6 py-3 font-medium text-white hover:bg-stone-800 disabled:opacity-60"
                >
                  {sending && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                  {t("Send message")}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
