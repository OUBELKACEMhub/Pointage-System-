"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { personalInfo } from "@/data/personal";
import { FadeIn } from "./ui/MotionPrimitives";
import { SectionHeading } from "./ui/SectionHeading";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "unconfigured";
    message: string;
  } | null>(null);

  const { github, linkedin } = personalInfo.socialLinks;

  function validate(current: FormValues): FormErrors {
    const nextErrors: FormErrors = {};

    if (current.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (minimum 2 characters).";
    }
    if (!EMAIL_REGEX.test(current.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (current.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject (minimum 3 characters).";
    }
    if (current.message.trim().length < 10) {
      nextErrors.message =
        "Please write a message of at least 10 characters.";
    }

    return nextErrors;
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function buildMailtoHref(): string {
    const bodyText = `From: ${values.name} (${values.email})\n\n${values.message}`;
    return `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      values.subject || "Portfolio Inquiry"
    )}&body=${encodeURIComponent(bodyText)}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields before submitting.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        error?: string;
      };

      if (res.ok && data.ok) {
        setStatus({
          type: "success",
          message:
            data.message ??
            "Thank you! Your message was delivered successfully.",
        });
        setValues({ name: "", email: "", subject: "", message: "" });
        setErrors({});
        return;
      }

      if (data.configured === false) {
        setStatus({
          type: "unconfigured",
          message:
            data.error ??
            "Email service is not configured yet. Use the button below to send via your email app.",
        });
        return;
      }

      setStatus({
        type: "error",
        message:
          data.error ??
          "Unable to send message right now. Please reach out directly by email.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while submitting the form. Please reach out directly by email.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-slate-800/70 bg-[#070b16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Connect"
            description="Open to internship opportunities, technical collaborations, and software or data engineering discussions."
          />
        </FadeIn>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <FadeIn delay={0.05} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-6 sm:p-8">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-100">
                  Direct Channels
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  Feel free to reach out directly via email or connect through
                  GitHub and LinkedIn.
                </p>

                {/* Email card */}
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                      <Mail
                        className="h-3.5 w-3.5 text-indigo-400"
                        aria-hidden="true"
                      />
                      Email
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2 py-1 text-[11px] font-medium text-slate-300 transition hover:border-indigo-400/60 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check
                            className="h-3 w-3 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-2 block break-all text-sm font-medium text-slate-100 transition hover:text-indigo-300"
                  >
                    {personalInfo.email}
                  </a>
                </div>

                {/* GitHub card */}
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                    <GithubIcon className="h-3.5 w-3.5 text-slate-300" />
                    GitHub
                  </span>
                  {github.url ? (
                    <a
                      href={github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 flex items-center justify-between gap-2 text-sm font-medium text-slate-100 transition hover:text-indigo-300"
                    >
                      <span>{github.username}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-slate-300">
                      {github.username}
                    </p>
                  )}
                  {github.note ? (
                    <p className="mt-1 text-xs text-slate-500">{github.note}</p>
                  ) : null}
                </div>

                {/* LinkedIn card */}
                <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                    <LinkedinIcon className="h-3.5 w-3.5 text-blue-400" />
                    LinkedIn
                  </span>
                  {linkedin.url ? (
                    <a
                      href={linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 flex items-center justify-between gap-2 text-sm font-medium text-slate-100 transition hover:text-indigo-300"
                    >
                      <span>{linkedin.username}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    <>
                      <p className="mt-2 text-sm font-medium text-slate-200">
                        {linkedin.username}
                      </p>
                      {linkedin.note ? (
                        <p className="mt-1 text-xs text-slate-500">
                          {linkedin.note}
                        </p>
                      ) : null}
                    </>
                  )}
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Contact Form */}
          <FadeIn delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-6 sm:p-8"
            >
              <h3 className="text-lg font-semibold text-slate-100">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                All fields are validated before submission.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) {
                      setErrors((prev) => ({ ...prev, subject: undefined }));
                    }
                  }}
                  placeholder="Internship opportunity or project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-1.5 w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full resize-y rounded-xl border border-slate-700/80 bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              {status ? (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-xl border p-4 text-sm ${
                    status.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                      : status.type === "unconfigured"
                        ? "border-amber-500/30 bg-amber-500/10 text-amber-200"
                        : "border-rose-500/30 bg-rose-500/10 text-rose-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {status.type === "success" ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-2">
                      <p>{status.message}</p>
                      {status.type === "unconfigured" ? (
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-xs font-medium text-amber-100 transition hover:bg-amber-500/25"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send via Email App</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>

                <span className="text-xs text-slate-500">
                  Direct email:{" "}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-slate-300 underline decoration-slate-600 underline-offset-2 hover:text-indigo-300"
                  >
                    {personalInfo.email}
                  </a>
                </span>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
