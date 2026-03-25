"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";
import { FiSend, FiLinkedin, FiGithub, FiMail } from "react-icons/fi";
import { personalInfo } from "@/data/personal";

const socialLinks = [
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    href: personalInfo.links.linkedin,
    username: "rexysararaju",
  },
  {
    icon: FiGithub,
    label: "GitHub",
    href: personalInfo.links.github,
    username: "github",
  },
  {
    icon: FiMail,
    label: "Email",
    href: `mailto:${personalInfo.email}`,
    username: personalInfo.email,
  },
];

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const emptyForm: FormState = { name: "", email: "", subject: "", message: "" };

// ─── Replace these with your real EmailJS credentials ──────────────────────
const EMAILJS_SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
const EMAILJS_PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;
// ───────────────────────────────────────────────────────────────────────────

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState<FormState>(emptyForm);
  const [sending, setSending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:    form.name,
          from_email:   form.email,
          subject:      form.subject,
          message:      form.message,
          to_email:     personalInfo.email,
        },
        EMAILJS_PUBLIC_KEY
      );
      toast.success("Message sent! I'll get back to you soon.");
      setForm(emptyForm);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 text-center"
        >
          <p className="font-mono text-primary text-sm tracking-widest uppercase mb-2">
            Get in touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary">
            Contact Me
          </h2>
          <div className="mt-3 mx-auto w-12 h-0.5 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* Left — info panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-2 flex flex-col gap-8"
          >
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-3">
                Let&apos;s work together
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                I&apos;m currently open to new opportunities, internships, and
                collaborations. Whether you have a project idea, a question, or
                just want to say hi — my inbox is always open.
              </p>
            </div>

            {/* Social links */}
            <div className="flex flex-col gap-3">
              {socialLinks.map(({ icon: Icon, label, href, username }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.25 + i * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-border hover:border-primary/40 transition-colors duration-200 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-200">
                    <Icon size={17} className="text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-text-secondary font-mono">
                      {label}
                    </p>
                    <p className="text-sm text-text-primary truncate font-medium">
                      {username}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-3"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-surface border border-border rounded-2xl p-6 md:p-8 flex flex-col gap-5"
            >
              {/* Name + Email row */}
              <div className="grid sm:grid-cols-2 gap-5">
                <Field
                  label="Name"
                  name="name"
                  type="text"
                  placeholder="Rexy Sara Raju"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <Field
                label="Subject"
                name="subject"
                type="text"
                placeholder="Let's collaborate on..."
                value={form.subject}
                onChange={handleChange}
              />

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-mono text-text-secondary uppercase tracking-wider">
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  name="message"
                  placeholder="Hi Rexy, I'd love to..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border text-text-primary placeholder-text-secondary/50 text-sm resize-none outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-colors duration-200"
                />
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={sending}
                whileHover={sending ? {} : { scale: 1.02, y: -1 }}
                whileTap={sending ? {} : { scale: 0.98 }}
                className="mt-1 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-white font-semibold text-sm tracking-wide shadow-lg shadow-primary/25 hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200"
              >
                {sending ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <FiSend size={15} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Reusable input field ────────────────────────────────────────────────────
function Field({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  required,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-mono text-text-secondary uppercase tracking-wider">
        {label} {required && <span className="text-primary">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-3 rounded-xl bg-background border border-border text-text-primary placeholder-text-secondary/50 text-sm outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-colors duration-200"
      />
    </div>
  );
}
