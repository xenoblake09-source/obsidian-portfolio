
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUp, Check, Copy, Mail, Send } from "lucide-react";
import { scrollToTarget } from "../lib/scroll";
import { Eyebrow, Reveal } from "./Section";
import Magnetic from "./Magnetic";

const EMAIL = "xeno.blake09@gmail.com";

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

    const subject = encodeURIComponent(
      `New project enquiry — ${name || "via obsidian portfolio"}`
    );

    const body = encodeURIComponent(
      `${message}\n\n— ${name}${from ? `\nReply to: ${from}` : ""}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setSent(true);
    window.setTimeout(() => setSent(false), 4000);
  };

  return (
    <>
      <section
        id="contact"
        className="relative scroll-mt-16 overflow-hidden pb-10 pt-28 lg:pt-40"
        aria-label="Contact"
      >
        <div className="pointer-events-none absolute left-1/2 top-24 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-electric/[0.08] blur-[160px]" />

        <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10">
          <Reveal>
            <Eyebrow index="05" text="Contact" />

            <h2 className="mt-8 font-display font-semibold uppercase leading-[0.94] tracking-tight">
              <span className="block text-[clamp(2.8rem,8.5vw,7.5rem)]">
                Have an idea?
              </span>

              <span className="block text-[clamp(2.8rem,8.5vw,7.5rem)]">
                Let&apos;s build{" "}
                <span className="font-accent font-normal normal-case italic text-electric-bright">
                  it.
                </span>
              </span>
            </h2>

            <p className="mt-8 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              A concept, a brand, a world you want people to step into — if it
              deserves more than a template, I want to hear about it. Tell me
              where you want to go; I&apos;ll engineer the way there.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-10">
            {/* Direct Channels */}
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-faint">
                Direct Channels
              </p>

              <div className="mt-6">
                <div className="group flex items-center justify-between border-t border-white/10 py-6">
                  <a
                    href={`mailto:${EMAIL}`}
                    className="flex items-center gap-4"
                    aria-label={`Email me at ${EMAIL}`}
                  >
                    <span className="flex h-11 w-11 items-center justify-center border border-white/15 transition-colors duration-300 group-hover:border-electric group-hover:bg-electric/10">
                      <Mail
                        className="h-4.5 w-4.5 text-electric-bright"
                        aria-hidden="true"
                      />
                    </span>

                    <span>
                      <span className="block font-mono text-[9px] uppercase tracking-[0.3em] text-faint">
                        Email
                      </span>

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
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-white" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}

                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="mt-10 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-white animate-pulse-dot" />

                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                  Currently accepting new projects
                </p>
              </div>
            </Reveal>

            {/* Project Enquiry Form */}
            <Reveal delay={0.12} className="lg:col-span-7 lg:pl-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-faint">
                Project Enquiry
              </p>

              <form
                onSubmit={onSubmit}
                className="mt-6 space-y-8"
                aria-label="Project enquiry form"
              >
                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cf-name"
                      className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist"
                    >
                      Your Name *
                    </label>

                    <input
                      id="cf-name"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Jane Creator"
                      className={inputClasses}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cf-email"
                      className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist"
                    >
                      Your Email *
                    </label>

                    <input
                      id="cf-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="jane@studio.com"
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cf-message"
                    className="font-mono text-[10px] uppercase tracking-[0.3em] text-mist"
                  >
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

        {/* Footer */}
        <footer className="relative mt-28 lg:mt-36" aria-label="Footer">
          <div className="mx-auto max-w-[1600px] px-6 sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 py-8">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-faint">
                © {new Date().getFullYear()} Obsidian — Creative Developer
              </p>

              <p
                className="font-mono text-[10px] uppercase tracking-[0.28em] text-faint"
                aria-label="Local time"
              >
                Local Time —{" "}
                <span className="text-ice tabular-nums">{time}</span>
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
