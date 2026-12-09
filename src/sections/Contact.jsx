import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { gsap } from "../experience/smoothScroll";
import { useGsap, SectionHead, ArrowUpRight } from "../components/kit";
import { socialLinks } from "../data/socialLinks";

const EMAILJS_SERVICE = "service_501";
const EMAILJS_TEMPLATE = "template_501";
const EMAILJS_KEY = "qh_lF64fPIXy8N3VN";

const SOCIALS = [
  { label: "GitHub", href: socialLinks.github, handle: "@Harshavardhan3011" },
  { label: "LinkedIn", href: socialLinks.linkedin, handle: "in/harshavardhanv" },
  { label: "Instagram", href: socialLinks.instagram, handle: "@itz_roronoa_zoro___" },
];

export default function Contact() {
  const root = useRef(null);
  const [fields, setFields] = useState({ name: "", email: "", phone: "", message: "" });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { ok: boolean, text: string } | null
  const [copied, setCopied] = useState(false);

  useGsap(root, () => {
    gsap.from(".contact-block", {
      autoAlpha: 0,
      y: 34,
      duration: 1,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: { trigger: ".contact-grid", start: "top 82%" },
    });
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = socialLinks.emailHref;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = fields.name.trim();
    const email = fields.email.trim();
    const phone = fields.phone.trim();
    const message = fields.message.trim();

    if (!name || !email || !message) {
      setStatus({ ok: false, text: "Please enter your name, email, and a message." });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      await emailjs.send(
        EMAILJS_SERVICE,
        EMAILJS_TEMPLATE,
        {
          name,
          email,
          phone: phone || "Not provided",
          message,
          time: new Date().toLocaleString(),
        },
        EMAILJS_KEY
      );
      setStatus({ ok: true, text: "Message delivered. I'll get back to you within 24 hours." });
      setFields({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus({
        ok: false,
        text: `Could not reach the mail relay right now — please email ${socialLinks.email} directly.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section ref={root} data-section="contact" id="contact" className="relative pb-24 pt-36 md:pb-32 md:pt-48">
      <div className="container-x">
        <SectionHead index="06" label="Contact" title={["Let's build", "something next."]}>
          <p className="lede max-w-xl">
            Looking for front-end engineering, full-stack collaboration, or an internship / full-time
            role. Send a note and let&apos;s talk.
          </p>
        </SectionHead>

        <div className="contact-grid mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct channels */}
          <div className="contact-block flex flex-col justify-between gap-10 lg:col-span-5">
            <div className="panel bg-void/75 p-7 md:p-8">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-jade">
                <span className="pulse-dot h-2 w-2 rounded-full bg-jade" />
                Available for opportunities
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Email</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href={socialLinks.emailHref}
                      className="break-all text-base font-medium text-ink transition-colors hover:text-jade"
                    >
                      {socialLinks.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mute transition-colors hover:border-jade hover:text-jade"
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Phone</p>
                  <a
                    href={socialLinks.phoneHref}
                    className="mt-1.5 inline-block text-base font-medium text-ink transition-colors hover:text-jade"
                  >
                    +91 {socialLinks.phone}
                  </a>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Location</p>
                  <p className="mt-1.5 text-base text-ink/90">{socialLinks.location}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-[20px] border border-white/10 bg-void/75 px-5 py-4 backdrop-blur-xl transition-colors hover:border-jade/50"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-ink group-hover:text-jade">
                      {s.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-mute">{s.handle}</p>
                  </div>
                  <ArrowUpRight className="text-mute group-hover:text-jade" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="contact-block lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="panel space-y-5 bg-void/75 p-7 md:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={fields.name}
                    onChange={onChange}
                    placeholder="Your name"
                    required
                    autoComplete="name"
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-ink placeholder:text-mute/50 transition-colors focus:border-jade focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={fields.email}
                    onChange={onChange}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-ink placeholder:text-mute/50 transition-colors focus:border-jade focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-phone" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
                  Phone <span className="text-mute/50">(optional)</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={fields.phone}
                  onChange={onChange}
                  placeholder="+91 ..."
                  autoComplete="tel"
                  className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-ink placeholder:text-mute/50 transition-colors focus:border-jade focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={fields.message}
                  onChange={onChange}
                  placeholder="Tell me about your project, role, or idea..."
                  required
                  className="w-full resize-y rounded-2xl border border-white/10 bg-black/40 px-4 py-3.5 text-sm text-ink placeholder:text-mute/50 transition-colors focus:border-jade focus:outline-none"
                />
              </div>

              {status && (
                <div
                  role="status"
                  className={`rounded-2xl border px-4 py-3 text-sm ${
                    status.ok
                      ? "border-jade/35 bg-jade/10 text-jade"
                      : "border-ember/40 bg-ember/10 text-ember"
                  }`}
                >
                  {status.text}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
                  Replies within 24h
                </span>
                <button type="submit" disabled={sending} className="btn-primary disabled:opacity-50">
                  {sending ? "Sending..." : "Send message"}
                  {!sending && <ArrowUpRight />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
