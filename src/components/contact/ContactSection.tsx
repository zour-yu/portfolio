"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  Send,
  Clock,
  ArrowUpRight,
  AlertCircle,
  Loader2,
  MapPin,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [apiError, setApiError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const email = "yasithumindu@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validateField = (field: "name" | "email" | "message", value: string): string | undefined => {
    if (field === "name") {
      if (!value.trim()) return "Name is required";
      if (value.trim().length < 2) return "Name must be at least 2 characters";
    }
    if (field === "email") {
      if (!value.trim()) return "Email address is required";
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return "Please enter a valid email address";
    }
    if (field === "message") {
      if (!value.trim()) return "Message cannot be empty";
      if (value.trim().length < 10) return "Message must be at least 10 characters";
    }
    return undefined;
  };

  const handleBlur = (field: "name" | "email" | "message") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: "name" | "email" | "message", value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (apiError) setApiError(null);
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: error }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nameError = validateField("name", formData.name);
    const emailError = validateField("email", formData.email);
    const messageError = validateField("message", formData.message);

    setTouched({ name: true, email: true, message: true });

    if (nameError || emailError || messageError) {
      setErrors({ name: nameError, email: emailError, message: messageError });
      return;
    }

    setIsSubmitting(true);
    setApiError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.error === "RESEND_API_KEY_MISSING") {
          setApiError(
            "Resend API key is not yet configured in .env.local. You can also send directly using your email client."
          );
        } else {
          setApiError(data.error || "Failed to dispatch message. Please try again or reach out directly.");
        }
        setIsSubmitting(false);
        return;
      }

      setIsSubmitting(false);
      setFormSubmitted(true);
    } catch (err: any) {
      setApiError("Network connection error. Please try again or reach out directly via email.");
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14 space-y-2.5">
          <div className="font-mono text-xs text-cyan-400 tracking-wider uppercase">
            04 / Contact
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Get in Touch
          </h2>
          <p className="text-zinc-400 max-w-xl text-sm sm:text-base leading-relaxed">
            Open to software engineering internships, junior roles, and technical collaborations.
          </p>
        </div>

        {/* Responsive Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Channels & Details */}
          <div className="lg:col-span-5 space-y-4">
            {/* Direct Email Card with One-Click Copy */}
            <div className="rounded-none border border-zinc-800/80 bg-zinc-900/75 p-5 hover:border-zinc-700 transition-colors">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="p-2.5 rounded-none bg-zinc-950 border border-zinc-800 text-cyan-400 shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">
                      Email
                    </div>
                    <div className="text-sm font-mono font-medium text-white truncate">
                      {email}
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-none bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer shrink-0"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-mono text-[11px]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-zinc-400" />
                      <span className="font-mono text-[11px]">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Location & Timezone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-none border border-zinc-800/80 bg-zinc-900/75 p-4 space-y-1">
                <div className="flex items-center gap-2 text-cyan-400">
                  <MapPin className="h-4 w-4" />
                  <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">
                    Location
                  </span>
                </div>
                <div className="text-sm font-bold text-white font-mono">
                  Wattala, Sri Lanka
                </div>
                <p className="text-[11px] text-zinc-400">Remote &amp; Onsite</p>
              </div>

              <div className="rounded-none border border-zinc-800/80 bg-zinc-900/75 p-4 space-y-1">
                <div className="flex items-center gap-2 text-cyan-400">
                  <Clock className="h-4 w-4" />
                  <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">
                    Timezone
                  </span>
                </div>
                <div className="text-sm font-bold text-white font-mono">
                  GMT+5:30
                </div>
                <p className="text-[11px] text-zinc-400">Sri Lanka Standard Time</p>
              </div>
            </div>

            {/* GitHub & LinkedIn Direct Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://github.com/zour-yu"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-none border border-zinc-800/80 bg-zinc-900/75 hover:bg-zinc-900/95 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-none bg-zinc-950 border border-zinc-800 text-zinc-300 group-hover:text-white transition-colors">
                    <GithubIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                      github.com/zour-yu
                    </div>
                    <div className="text-[11px] text-zinc-400">GitHub</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <a
                href="https://linkedin.com/in/yasith2003"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-4 rounded-none border border-zinc-800/80 bg-zinc-900/75 hover:bg-zinc-900/95 hover:border-zinc-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-none bg-zinc-950 border border-zinc-800 text-zinc-300 group-hover:text-white transition-colors">
                    <LinkedinIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                      yasith2003
                    </div>
                    <div className="text-[11px] text-zinc-400">LinkedIn</div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-none border border-zinc-800/80 bg-zinc-900/75 p-7 sm:p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white">Send a Message</h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Fill out the form below or email me directly at {email}.
                </p>
              </div>

              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-none border border-emerald-500/30 bg-emerald-950/20 p-8 text-center space-y-3"
                >
                  <div className="inline-flex p-3 rounded-none bg-emerald-500/20 text-emerald-400 mb-2">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">Message Sent</h4>
                  <p className="text-sm text-zinc-300 max-w-sm mx-auto">
                    Thanks for reaching out. I will review your message and reply shortly.
                  </p>
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({ name: "", email: "", message: "" });
                      setTouched({});
                      setErrors({});
                    }}
                    className="mt-4 text-xs font-mono text-cyan-400 hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {apiError && (
                    <div className="p-3.5 rounded-none border border-amber-500/30 bg-amber-950/20 text-xs text-amber-200 flex items-start gap-2.5">
                      <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <div>{apiError}</div>
                        <a
                          href={`mailto:${email}?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(formData.name || "Visitor")}&body=${encodeURIComponent(formData.message)}`}
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-cyan-400 hover:underline"
                        >
                          <span>Open default email client instead</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Name Field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-300 flex items-center justify-between">
                      <span>Your Name</span>
                      {touched.name && !errors.name && formData.name && (
                        <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                          <Check className="h-3 w-3" /> Valid
                        </span>
                      )}
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                      className={`w-full rounded-none border bg-zinc-950/80 px-4 py-2.5 text-sm text-white placeholder-zinc-400 focus:outline-none transition-all ${
                        errors.name && touched.name
                          ? "border-red-500/70 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                          : "border-zinc-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                      }`}
                    />
                    {errors.name && touched.name && (
                      <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1 font-mono">
                        <AlertCircle className="h-3 w-3" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-300 flex items-center justify-between">
                      <span>Email Address</span>
                      {touched.email && !errors.email && formData.email && (
                        <span className="text-[11px] text-emerald-400 font-mono flex items-center gap-1">
                          <Check className="h-3 w-3" /> Valid
                        </span>
                      )}
                    </label>
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                      className={`w-full rounded-none border bg-zinc-950/80 px-4 py-2.5 text-sm text-white placeholder-zinc-400 focus:outline-none transition-all ${
                        errors.email && touched.email
                          ? "border-red-500/70 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                          : "border-zinc-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                      }`}
                    />
                    {errors.email && touched.email && (
                      <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1 font-mono">
                        <AlertCircle className="h-3 w-3" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-300">
                      <span>Message</span>
                      <span className="text-[10px] text-zinc-400">
                        {formData.message.length} chars
                      </span>
                    </div>
                    <textarea
                      rows={4}
                      placeholder="Tell me about your project, role, or inquiry..."
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      onBlur={() => handleBlur("message")}
                      className={`w-full rounded-none border bg-zinc-950/80 px-4 py-2.5 text-sm text-white placeholder-zinc-400 focus:outline-none transition-all resize-none ${
                        errors.message && touched.message
                          ? "border-red-500/70 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                          : "border-zinc-800 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                      }`}
                    />
                    {errors.message && touched.message && (
                      <p className="text-[11px] text-red-400 flex items-center gap-1 mt-1 font-mono">
                        <AlertCircle className="h-3 w-3" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full inline-flex items-center justify-center gap-2 rounded-none bg-zinc-100 py-3.5 px-6 text-sm font-semibold text-zinc-950 hover:bg-white transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin text-zinc-900" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4 text-zinc-900 group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default ContactSection;
