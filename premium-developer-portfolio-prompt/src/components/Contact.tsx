import { useEffect, useState, type FormEvent } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";

function GithubIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function LinkedinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
import { scrollToTarget } from "../lib/scroll";
import { Eyebrow, Reveal } from "./Section";
import Magnetic from "./Magnetic";

const EMAIL = "hello@example.com"; // placeholder — replace with a real inbox
const GITHUB_URL = "https://github.com/"; // placeholder profile
const LINKEDIN_URL = "https://www.linkedin.com/"; // placeholder profile

const inputClasses =
  "w-full border-b border-white/15 bg-transparent py-3.5 text-base text-white placeholder:text-faint/70 outline-none transition-colors duration-300 focus:border-electric";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`New project enquiry — ${name || "via obsidian portfolio"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${from ? `\nReply to: ${from}` : ""}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    window.setTimeout(() => setSent(false), 4000);
  };

  return (
    <>
      <section id="contact" className="relative scroll-mt-16 overflow-hidden pb-10 pt-28 lg:pt-40" aria-label="Contact">
        <div className="pointer-events-none absolute left-1/2 top-24 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-electric/[0.08] blur-[160px]" />

        <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10">
          <Reveal>
            <Eyebrow index="05" text="Contact" />
            <h2 className="mt-8 font-display font-semibold uppercase leading-[0.94] tracking-tight">
              <span className="block text-[clamp(2.8rem,8.5vw,7.5rem)]">Have an idea?</span>
              <span className="block text-[clamp(2.8rem,8.5vw,7.5rem)]">
                Let&apos;s build{" "}
                <span className="font-accent font-normal normal-case italic text-electric-bright">it.</span>
              </span>
            </h2>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              A concept, a brand, a world you want people to step into — if it
              deserves more than a template, I want to hear about it. Tell me
              where you want to go; I&apos;ll engineer the way there.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
            {/* direct channels */}
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-faint">Direct Channels</p>
              <div className="mt-6">
                <div className="group flex items-center justify-between border-t border-white/10 py-6">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-4"
                    aria-label={`Email me at ${EMAIL}`}
                  >
                    <span className="flex h-11 w-11 items-center justify-center border border-white/15 transition-colors duration-300 group-hover:border-electric group-hover:bg-electric/10">
                      <Mail className="h-4.5 w-4.5 text-electric-bright" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-faint">Email</span>
                      <span className="mt-1 block font-display text-lg font-medium text-white sm:text-xl">
                        {EMAIL}
                      </span>
                    </span>
                  </a>
                  <button
                    onClick={copyEmail}
                    className="flex items-center gap-2 border border-white/15 px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.22em] text-mist transition-colors duration-300 hover:border-electric hover:text-white"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-white" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                {[
                  { label: "GitHub", handle: "@username — placeholder", href: GITHUB_URL, Icon: GithubIcon },
                  { label: "LinkedIn", handle: "in/username — placeholder", href: LINKEDIN_URL, Icon: LinkedinIcon },
                ].map(({ label, handle, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border-t border-white/10 py-6 last:border-b"
                  >
                    <span className="flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center border border-white/15 transition-colors duration-300 group-hover:border-electric group-hover:bg-electric/10">
                        <Icon className="h-4.5 w-4.5 text-electric-bright" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-faint">{label}</span>
                        <span className="mt-1 block font-display text-lg font-medium text-white sm:text-xl">{handle}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-faint transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric-bright" />
                  </a>
                ))}
              </div>

              <div className="mt-10 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-white animate-pulse-dot" />
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                  Currently accepting new projects
                </p>
              </div>
            </Reveal>

            {/* enquiry form */}
            <Reveal delay={0.12} className="lg:col-span-7 lg:pl-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-faint">
                Project Enquiry
              </p>
              <form onSubmit={onSubmit} className="mt-6 space-y-8" aria-label="Project enquiry form">
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cf-name" className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist">
                      Your Name *
                    </label>
                    <input id="cf-name" name="name" required autoComplete="name" placeholder="Jane Creator" className={inputClasses} />
                  </div>
                  <div>
                    <label htmlFor="cf-email" className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist">
                      Your Email *
                    </label>
                    <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="jane@studio.com" className={inputClasses} />
                  </div>
                </div>
                <div>
                  <label htmlFor="cf-message" className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist">
                    The Idea *
                  </label>
                  <textarea
                    id="cf-message"
                    name="message"
                    required
                    rows={4}
                    placeholder="A cinematic product site with real-time 3D and scroll storytelling…"
                    className={`${inputClasses} resize-none`}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-6">
                  <Magnetic>
                    <button
                      type="submit"
                      className="group flex items-center gap-3 bg-electric px-7 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-void shadow-[0_0_36px_rgba(255,255,255,0.14)] transition-shadow duration-300 hover:shadow-[0_0_54px_rgba(255,255,255,0.28)]"
                    >
                      {sent ? "Opening Mail…" : "Send Enquiry"}
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </Magnetic>
                  <p className="max-w-[240px] text-xs leading-relaxed text-faint">
                    Submitting opens your email client with the message
                    pre-written — no data is stored.
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>

        {/* ---------------- footer ---------------- */}
        <footer className="relative mt-28 lg:mt-36" aria-label="Footer">
          <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 py-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-faint">
                © {new Date().getFullYear()} Obsidian — Creative Developer
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-faint" aria-label="Local time">
                Local Time — <span className="text-ice tabular-nums">{time}</span>
              </p>
              <p className="hidden font-mono text-[10px] uppercase tracking-[0.28em] text-faint md:block">
                Built with React · Three.js · GSAP
              </p>
              <Magnetic strength={0.4}>
                <button
                  onClick={() => scrollToTarget(0)}
                  className="group flex items-center gap-2.5 border border-white/15 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:border-electric hover:bg-electric/10"
                  aria-label="Back to top"
                >
                  Top
                  <ArrowUp className="h-3.5 w-3.5 text-electric-bright transition-transform duration-300 group-hover:-translate-y-0.5" />
                </button>
              </Magnetic>
            </div>
          </div>

          <div className="overflow-hidden px-2 pb-4" aria-hidden="true">
            <p className="text-stroke-faint select-none text-center font-display text-[13.5vw] font-bold uppercase leading-[0.85] tracking-tight">
              Obsidian
            </p>
          </div>
        </footer>
      </section>
    </>
  );
}
