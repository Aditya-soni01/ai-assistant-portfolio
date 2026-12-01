import { useState } from "react";
import {
  RiMailLine,
  RiMapPinLine,
  RiSendPlane2Line,
  RiTerminalBoxLine,
  RiCheckLine,
  RiGithubLine,
  RiLinkedinBoxLine,
  RiFileTextLine,
  RiFileCopyLine,
} from "react-icons/ri";
import { personalInfo } from "@data/data";

// Optional JSON endpoint (for example a Formspree form URL). Without it the
// form hands the message to the visitor's email app instead of sending it.
const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL;

const iconBySocialId = {
  github: <RiGithubLine className="h-5 w-5" aria-hidden="true" />,
  linkedin: <RiLinkedinBoxLine className="h-5 w-5" aria-hidden="true" />,
};

const contactItems = [
  {
    id: "email",
    label: "Email",
    value: personalInfo.email,
    icon: <RiMailLine className="h-5 w-5" aria-hidden="true" />,
    href: `mailto:${personalInfo.email}`,
  },
  {
    id: "location",
    label: "Location",
    value: `${personalInfo.location} · ${personalInfo.availability}`,
    icon: <RiMapPinLine className="h-5 w-5" aria-hidden="true" />,
  },
];

const inputClassName =
  "w-full rounded-lg border border-white/20 bg-[#0a1121] px-4 py-3 text-sm text-[#e5eeff] outline-none transition-colors placeholder:text-[#7f91be] focus:border-cyan-200/70";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("error");
      setStatusMessage("Please fill in your name, email and message.");
      return;
    }

    if (!CONTACT_API_URL) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${payload.name}`);
      const body = encodeURIComponent(
        `Name: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`
      );
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      setStatus("handoff");
      setStatusMessage(
        `Your email app should open with this message filled in. Nothing is sent until you press Send there. If nothing opened, write to ${personalInfo.email}.`
      );
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...payload, source: "portfolio-contact-form" }),
      });

      if (!response.ok) {
        throw new Error(`Contact API failed with status ${response.status}`);
      }

      setStatus("success");
      setStatusMessage("Thanks, your message was sent. I will reply by email.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
      setStatusMessage(`Could not send the message. Please email me directly at ${personalInfo.email}.`);
      console.error("[contact] submit failed:", error);
    }
  };

  const resumeLinks = Object.values(personalInfo.resumes);

  return (
    <section id="terminal" className="mx-auto w-full max-w-[1200px] scroll-mt-32 px-4 sm:px-6 lg:px-8">
      <div className="mb-10 flex items-center gap-4">
        <RiTerminalBoxLine className="h-6 w-6 text-cyan-100" aria-hidden="true" />
        <h2 className="font-display text-3xl font-semibold text-[#f2f6ff]">Contact</h2>
        <div className="ml-2 h-px flex-1 bg-cyan-200/20" />
      </div>

      <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-5">
        <div className="glass-card rounded-xl border border-cyan-200/20 bg-white/5 p-6 lg:col-span-3">
          <p className="mb-2 font-mono text-xs tracking-[0.1em] text-cyan-100/80">LET&apos;S BUILD SOMETHING PRACTICAL</p>
          <p className="mb-6 text-sm text-[#c4d0ec]">
            Hiring for a remote role, or need a .NET, Python or AI build? Send a short note.
          </p>

          <div aria-live="polite">
            {status === "success" && (
              <div className="mb-5 flex items-start gap-2 rounded-lg border border-emerald-400/40 bg-emerald-900/20 p-3 text-sm text-emerald-300">
                <RiCheckLine className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                {statusMessage}
              </div>
            )}

            {status === "handoff" && (
              <div className="mb-5 rounded-lg border border-cyan-300/40 bg-cyan-900/20 p-3 text-sm text-cyan-200">
                {statusMessage}
              </div>
            )}

            {status === "error" && (
              <div className="mb-5 rounded-lg border border-red-400/40 bg-red-900/20 p-3 text-sm text-red-300">
                {statusMessage}
              </div>
            )}

            {status === "sending" && (
              <div className="mb-5 rounded-lg border border-cyan-300/40 bg-cyan-900/20 p-3 text-sm text-cyan-200">
                Sending your message...
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="contact-name" className="sr-only">
                Your name
              </label>
              <input
                id="contact-name"
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Your name"
                autoComplete="name"
                required
                className={inputClassName}
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="sr-only">
                Your email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                placeholder="Your email"
                autoComplete="email"
                required
                className={inputClassName}
              />
            </div>
            <div>
              <label htmlFor="contact-message" className="sr-only">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={onChange}
                placeholder="Tell me about your project or role"
                required
                className={`${inputClassName} resize-none`}
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-200/40 bg-gradient-to-r from-cyan-300 to-blue-300 px-7 py-3 font-mono text-xs tracking-[0.1em] text-[#111527] transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              <RiSendPlane2Line className="h-4 w-4" aria-hidden="true" />
              {status === "sending" ? "SENDING..." : CONTACT_API_URL ? "SEND_MESSAGE" : "OPEN_IN_EMAIL_APP"}
            </button>
          </form>
        </div>

        <div className="space-y-4 lg:col-span-2">
          {contactItems.map((item) => {
            const content = (
              <div className="glass-card flex items-start gap-3 rounded-xl border border-cyan-200/20 bg-white/5 p-4">
                <span className="mt-0.5 text-cyan-100">{item.icon}</span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#95a8d5]">{item.label}</p>
                  <p className="text-sm text-[#e8efff]">{item.value}</p>
                </div>
              </div>
            );

            if (item.href) {
              return (
                <a key={item.id} href={item.href} className="block transition-opacity hover:opacity-90">
                  {content}
                </a>
              );
            }

            return <div key={item.id}>{content}</div>;
          })}

          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-200/30 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-cyan-100 transition-colors hover:bg-cyan-100/10"
          >
            {copied ? (
              <RiCheckLine className="h-4 w-4" aria-hidden="true" />
            ) : (
              <RiFileCopyLine className="h-4 w-4" aria-hidden="true" />
            )}
            {copied ? "Email copied" : "Copy email"}
          </button>

          <div className="glass-card rounded-xl border border-violet-200/25 bg-white/5 p-4">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-violet-100/80">Profiles</p>
            <div className="space-y-2">
              {personalInfo.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-[#dce7ff] transition-colors hover:text-cyan-200"
                >
                  {iconBySocialId[social.id] || <RiMailLine className="h-5 w-5" aria-hidden="true" />}
                  {social.label}
                </a>
              ))}
              {resumeLinks.map((resume) => (
                <a
                  key={resume.href}
                  href={resume.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-sm text-[#dce7ff] transition-colors hover:text-cyan-200"
                >
                  <RiFileTextLine className="h-5 w-5" aria-hidden="true" />
                  {resume.shortLabel}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
