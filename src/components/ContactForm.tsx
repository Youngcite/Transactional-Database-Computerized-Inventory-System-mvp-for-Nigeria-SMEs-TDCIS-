"use client";

import React, { useState } from "react";
import { Mail, MessageSquare, Send, CheckCircle, ArrowRight, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "AI Automation Consulting",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate sending, then trigger native mailto
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      triggerConfetti();

      // Formulate the mailto link
      const emailBody = `Hi Azeez,%0D%0A%0D%0A${encodeURIComponent(formData.message)}%0D%0A%0D%0ABest regards,%0D%0A${encodeURIComponent(formData.name)} (${encodeURIComponent(formData.email)})`;
      const mailtoUrl = `mailto:oyebamijiex@gmail.com?subject=${encodeURIComponent(`[Consultation Request] ${formData.subject}`)}&body=${emailBody}`;

      // Delay opening the client email client slightly to show the success state
      setTimeout(() => {
        window.location.href = mailtoUrl;
      }, 800);
    }, 1500);
  };

  const handleWhatsAppChat = () => {
    const text = `Hi Azeez, I would like to schedule a consultation regarding: ${formData.subject || "AI Automation and Network Reliability"}.`;
    const whatsappUrl = `https://wa.me/2348105019708?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Your Name <span className="text-emerald-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Azeez Adekunle"
                  className="w-full px-4 py-3 bg-zinc-900/50 dark:bg-zinc-900/60 border border-zinc-200/20 dark:border-zinc-800/80 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 transition-all focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Email Address <span className="text-emerald-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. oyebamijiex@gmail.com"
                  className="w-full px-4 py-3 bg-zinc-900/50 dark:bg-zinc-900/60 border border-zinc-200/20 dark:border-zinc-800/80 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 transition-all focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Consultation Topic
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-900 dark:bg-zinc-900/60 border border-zinc-200/20 dark:border-zinc-800/80 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-zinc-900 dark:text-zinc-100 transition-all focus:outline-none cursor-pointer"
              >
                <option value="AI Automation Consulting">AI Automation Consulting</option>
                <option value="Network Reliability Consulting">Network Reliability Consulting</option>
                <option value="Custom Software Development">Custom Software Development</option>
                <option value="Database Solutions">Database Solutions</option>
                <option value="Technical Collaboration & General Inquiry">Technical Collaboration & General Inquiry</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">
                Project Details / Message <span className="text-emerald-500">*</span>
              </label>
              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Describe your requirements, goals, or schedule availability..."
                className="w-full px-4 py-3 bg-zinc-900/50 dark:bg-zinc-900/60 border border-zinc-200/20 dark:border-zinc-800/80 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 transition-all focus:outline-none resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold bg-gradient-to-r from-blue-600 to-emerald-600 text-white shadow-lg hover:shadow-xl hover:from-blue-500 hover:to-emerald-500 active:scale-[0.98] transition-all duration-300 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Preparing Mail...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Schedule a Consultation
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleWhatsAppChat}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900/80 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200/30 dark:border-zinc-800/50 transition-all duration-300 active:scale-[0.98] cursor-pointer"
              >
                <Phone className="w-5 h-5 text-emerald-500" />
                Chat on WhatsApp
              </button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center text-center py-12 px-6 bg-emerald-500/10 dark:bg-emerald-500/5 border border-emerald-500/20 dark:border-emerald-500/10 rounded-2xl"
          >
            <CheckCircle className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">
              Consultation Form Ready!
            </h3>
            <p className="text-zinc-600 dark:text-zinc-300 max-w-md mb-6">
              Thank you for reaching out, {formData.name}! Your consultation details have been compiled. Your native email app is launching to securely complete your submission.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
              <a
                href={`mailto:oyebamijiex@gmail.com?subject=[Consultation Request] ${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(formData.message)}`}
                className="flex-1 py-3 px-4 text-center bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-medium transition-colors cursor-pointer"
              >
                Open Email Client Again
              </a>
              <button
                type="button"
                onClick={() => {
                  setFormData({ name: "", email: "", subject: "AI Automation Consulting", message: "" });
                  setIsSubmitted(false);
                }}
                className="flex-1 py-3 px-4 text-center bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 rounded-xl font-medium transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}