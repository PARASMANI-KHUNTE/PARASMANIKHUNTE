import React, { useState } from "react";
import { Mail, MapPin, Github, Linkedin, Send } from "lucide-react";
import { profile } from "../../data/profile";
import { useTheme } from "../../context/ThemeContext";
import { useToast } from "../../context/ToastContext";

const ContactSection = () => {
  const { isDarkMode } = useTheme();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      showToast(`Email copied: ${profile.email}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast(`Could not copy automatically. Email: ${profile.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailSubject = subject.trim() || `Message from ${name.trim() || "Portfolio Visitor"}`;
    const bodyLines = [
      name.trim() ? `Hi Parasmani,\n\nMy name is ${name.trim()}.` : "Hi Parasmani,",
      message.trim()
    ].filter(Boolean);
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      mailSubject
    )}&body=${encodeURIComponent(bodyLines.join("\n\n"))}`;
    window.location.href = mailtoUrl;
    showToast("Opening your email client with the draft message.");
  };

  const inputClass = `w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none transition-colors ${
    isDarkMode
      ? "bg-gray-900/70 border-gray-700 text-white placeholder-gray-500 focus:border-amber-500"
      : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-amber-500"
  }`;

  return (
    <section
      id="contact"
      className="py-14 max-w-5xl mx-auto border-t border-gray-200 dark:border-gray-800"
    >
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-500 mb-1 block">
          Get in Touch
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
          Let&apos;s Build Something Together
        </h2>
        <p className={`text-sm sm:text-base leading-relaxed ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
          {profile.availability || "Open to full-time Backend and Full-Stack engineering roles."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 max-w-4xl mx-auto">
        {/* Left: Direct contact info */}
        <div className="md:col-span-2 space-y-4">
          <button
            onClick={handleCopyEmail}
            type="button"
            className={`w-full p-5 rounded-2xl border text-left transition-colors cursor-pointer ${
              isDarkMode
                ? "bg-gray-800/40 border-gray-800 hover:border-amber-500/40"
                : "bg-white border-gray-200 hover:border-amber-300"
            }`}
            title="Click to copy email address"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${isDarkMode ? "bg-amber-500/10 text-amber-400" : "bg-amber-50 text-amber-600"}`}>
                <Mail className="w-5 h-5" />
              </div>
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                copied
                  ? "bg-emerald-500/20 text-emerald-400"
                  : isDarkMode
                  ? "bg-gray-700 text-gray-300"
                  : "bg-gray-100 text-gray-600"
              }`}>
                {copied ? "Copied!" : "Click to copy"}
              </span>
            </div>
            <div className="text-xs text-gray-400 font-medium">Direct Email</div>
            <div className="text-sm font-bold truncate mt-0.5">{profile.email}</div>
          </button>

          <div
            className={`p-5 rounded-2xl border text-left ${
              isDarkMode ? "bg-gray-800/40 border-gray-800" : "bg-white border-gray-200"
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className={`p-2 rounded-lg ${isDarkMode ? "bg-amber-500/10 text-amber-400" : "bg-amber-50 text-amber-600"}`}>
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs text-gray-400 font-medium">Location</div>
                <div className="text-sm font-bold">Bilaspur, CG, India</div>
              </div>
            </div>
            <div className={`text-xs mt-1 ${isDarkMode ? "text-emerald-400" : "text-emerald-600"}`}>
              Open to remote &amp; hybrid roles
            </div>
          </div>

          <div
            className={`p-5 rounded-2xl border text-left ${
              isDarkMode ? "bg-gray-800/40 border-gray-800" : "bg-white border-gray-200"
            }`}
          >
            <div className="text-xs text-gray-400 font-medium mb-3">Profiles</div>
            <div className="flex items-center gap-4">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-amber-500 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold hover:text-amber-500 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Inline message form */}
        <form
          onSubmit={handleSubmit}
          className={`md:col-span-3 p-6 rounded-2xl border space-y-4 ${
            isDarkMode ? "bg-gray-800/40 border-gray-800" : "bg-white border-gray-200"
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold mb-1.5 text-gray-400">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold mb-1.5 text-gray-400">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="SDE-1 / Backend Role"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold mb-1.5 text-gray-400">
              Message
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi Parasmani, I'd love to discuss an opportunity..."
              className={`${inputClass} resize-none`}
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
