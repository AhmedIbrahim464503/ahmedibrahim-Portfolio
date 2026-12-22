import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Terminal,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import avatarImage from "@/assets/profile-avatar.jpg";
import { profileData, type PolarityMode } from "@/data/portfolioData";

interface CommandPortalFooterProps {
  polarity: PolarityMode;
  prefilledSubject: string;
  onOpenResume: () => void;
}

const directChannels = [
  {
    label: "PRIMARY EMAIL",
    value: profileData.email,
    copy: profileData.email,
    href: `mailto:${profileData.email}`,
    icon: Mail,
  },
  {
    label: "PRIMARY PHONE / WHATSAPP",
    value: profileData.primaryPhone,
    copy: profileData.primaryPhone,
    href: `tel:${profileData.primaryPhone.replace(/\s+/g, "")}`,
    icon: Phone,
  },
  {
    label: "SECONDARY PHONE",
    value: profileData.secondaryPhone,
    copy: profileData.secondaryPhone,
    href: `tel:${profileData.secondaryPhone.replace(/\s+/g, "")}`,
    icon: Phone,
  },
  {
    label: "GITHUB REPOSITORIES",
    value: profileData.githubHandle,
    copy: profileData.githubUrl,
    href: profileData.githubUrl,
    icon: Github,
  },
  {
    label: "LINKEDIN NETWORK",
    value: profileData.linkedinHandle,
    copy: profileData.linkedinUrl,
    href: profileData.linkedinUrl,
    icon: Linkedin,
  },
];

const CommandPortalFooter = ({
  polarity,
  prefilledSubject,
  onOpenResume,
}: CommandPortalFooterProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [localTime, setLocalTime] = useState<string>("");

  const showStoneCurve = polarity !== "dark";

  useEffect(() => {
    if (prefilledSubject) {
      setFormData((prev) => ({ ...prev, subject: prefilledSubject }));
    }
  }, [prefilledSubject]);

  useEffect(() => {
    const tick = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: profileData.timezone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setLocalTime("UTC+5");
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const handleCopy = (text: string, label: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedLabel(label);
    setTimeout(() => setCopiedLabel(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: profileData.web3FormsKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        confetti({
          particleCount: 110,
          spread: 75,
          origin: { y: 0.65 },
          colors: ["#FF4D1C", "#D9F938", "#2EE6A6", "#F59E0B"],
        });

        toast({
          title: "Dispatch Received",
          description:
            "Thank you for reaching out — Ahmed Ibrahim will respond shortly.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        toast({
          title: "Transmission Error",
          description:
            "Unable to deliver payload right now. Please email ahmed.1036ibrahim491@gmail.com directly.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Transmission Error",
        description:
          "Network error while sending message. Please use direct email or phone copy.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="dispatch"
      className="relative bg-[#08080A] text-[#F4F0E8] overflow-hidden"
    >
      {/* Dennis Snellenberg Style Curved Section Transition From Warm Stone */}
      {showStoneCurve && (
        <div
          aria-hidden="true"
          className="w-full overflow-hidden leading-none bg-[#08080A]"
        >
          <svg
            viewBox="0 0 1440 74"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-16 block"
          >
            <path
              d="M0,0 L1440,0 L1440,18 Q720,74 0,18 Z"
              fill="rgba(233, 226, 213, 0.96)"
            />
          </svg>
        </div>
      )}

      <div className="container mx-auto relative z-10 pt-16 sm:pt-20 pb-14 space-y-16">
        {/* Top Monumental CTA Banner + Magnetic Circular Disc */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-[#F4F0E8]/10">
          <div className="space-y-3 max-w-2xl">
            <div className="font-mono text-xs text-[#2EE6A6] font-bold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#2EE6A6] animate-pulse" />
              <span>[06 // COMMAND PORTAL • OPEN FOR AI SYSTEMS &amp; LLMOPS]</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <img
                  src={avatarImage}
                  alt="Ahmed Ibrahim"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#FF4D1C] shadow-[0_0_24px_rgba(255,77,28,0.35)]"
                  style={{ filter: "contrast(1.06) saturate(0.9)" }}
                />
                <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#2EE6A6] border-2 border-[#08080A]" />
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-6xl tracking-tight leading-[1.03]">
                Let&apos;s Scale Your{" "}
                <span className="font-serif italic font-normal text-4xl sm:text-7xl text-[#FF4D1C]">
                  LLM Infrastructure.
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#B6AFA4] leading-relaxed">
              Deploying a private vLLM / GPUStack serving cluster, architecting
              stateful agent harnesses, or hiring an AI Systems Engineer who
              ships production code? Dispatch directly below.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#dispatch-form"
              className="w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-[#FF4D1C] to-[#F59E0B] text-[#08080A] font-display font-extrabold text-sm flex flex-col items-center justify-center text-center shadow-[0_0_50px_rgba(255,77,28,0.4)] hover:scale-105 transition-transform shrink-0"
            >
              <span>Initiate</span>
              <span className="inline-flex items-center gap-0.5">
                Dispatch <ArrowUpRight size={15} />
              </span>
            </a>
          </div>
        </div>

        {/* Main 12-Col Grid: Live Telemetry & Direct Channels vs Encrypted Dispatch Form */}
        <div className="grid lg:grid-cols-12 gap-10 lg:items-stretch">
          {/* Left 5 Cols: Live Chronometer + Resume Card + Copyable Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div className="chamfer-sm carbon-panel-amber p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#F4F0E8]/10 font-mono text-xs">
                <span className="text-[#D9F938] font-bold">
                  LIVE CHRONOMETER // PKT
                </span>
                <span className="text-[#2EE6A6]">UTC+5</span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#FF4D1C]/15 text-[#FF4D1C]">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] text-[#9E988E]">
                      ISLAMABAD LOCAL TIME
                    </div>
                    <div className="font-mono font-bold text-lg text-[#F4F0E8] tabular-nums">
                      {localTime || "Loading..."}
                    </div>
                  </div>
                </div>

                <div className="text-right font-mono text-xs">
                  <div className="text-[10px] text-[#9E988E]">BASE</div>
                  <div className="text-[#F4F0E8] inline-flex items-center gap-1 mt-0.5">
                    <MapPin size={12} className="text-[#FF4D1C]" />
                    <span>NUST SEECS</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenResume}
                className="w-full py-2.5 px-4 rounded-xl bg-[#16161D] hover:bg-[#20202A] border border-[#F4F0E8]/15 font-mono text-xs font-bold text-[#D9F938] flex items-center justify-between transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <FileText size={14} className="text-[#FF4D1C]" />
                  <span>Open Auto-Synced Resume.pdf</span>
                </span>
                <span>PREVIEW / DL ↗</span>
              </button>
            </div>

            <div className="space-y-2.5">
              <div className="font-mono text-[11px] text-[#9E988E] uppercase tracking-wider font-bold px-1">
                Direct Communication Endpoints
              </div>
              {directChannels.map((ch) => {
                const Icon = ch.icon;
                const isCopied = copiedLabel === ch.label;
                return (
                  <a
                    key={ch.label}
                    href={ch.href}
                    target={ch.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      ch.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="carbon-panel rounded-xl p-3.5 flex items-center justify-between gap-3 hover:border-[#FF4D1C]/50 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2.5 rounded-lg bg-[#191922] text-[#FF4D1C] shrink-0">
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] text-[#9E988E]">
                          {ch.label}
                        </div>
                        <div className="font-semibold text-xs sm:text-sm text-[#F4F0E8] group-hover:text-[#FF4D1C] transition-colors truncate">
                          {ch.value}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleCopy(ch.copy, ch.label, e)}
                      title="Copy to clipboard"
                      className="p-2 rounded-lg bg-[#181820] hover:bg-[#252532] text-[#B6AFA4] hover:text-[#F4F0E8] shrink-0"
                    >
                      {isCopied ? (
                        <Check size={14} className="text-[#2EE6A6]" />
                      ) : (
                        <Copy size={14} />
                      )}
                    </button>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right 7 Cols: Encrypted Web3Forms Dispatch Terminal */}
          <div
            id="dispatch-form"
            className="lg:col-span-7 chamfer-frame carbon-panel p-6 sm:p-9 flex flex-col justify-between gap-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#F4F0E8]/10">
              <div>
                <h3 className="font-display font-extrabold text-2xl flex items-center gap-2.5">
                  <Terminal size={20} className="text-[#FF4D1C]" />
                  <span>Transmit Direct Payload</span>
                </h3>
                <p className="font-mono text-xs text-[#9E988E] mt-1">
                  Delivered directly to Ahmed Ibrahim&apos;s inbox via Web3Forms.
                </p>
              </div>
              <span className="hidden sm:inline font-mono text-[11px] px-2.5 py-1 rounded bg-[#2EE6A6]/10 text-[#2EE6A6] border border-[#2EE6A6]/25">
                TLS READY
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="dispatch-name"
                    className="font-mono text-[11px] font-semibold text-[#C7C0B5] mb-1.5 block"
                  >
                    YOUR NAME *
                  </label>
                  <Input
                    id="dispatch-name"
                    placeholder="Andrej Karpathy"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="bg-[#08080A] border-[#F4F0E8]/15 focus-visible:ring-[#FF4D1C] rounded-xl h-12 text-sm text-[#F4F0E8]"
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="dispatch-email"
                    className="font-mono text-[11px] font-semibold text-[#C7C0B5] mb-1.5 block"
                  >
                    YOUR EMAIL *
                  </label>
                  <Input
                    id="dispatch-email"
                    type="email"
                    placeholder="name@company.ai"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="bg-[#08080A] border-[#F4F0E8]/15 focus-visible:ring-[#FF4D1C] rounded-xl h-12 text-sm text-[#F4F0E8]"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="dispatch-subject"
                  className="font-mono text-[11px] font-semibold text-[#C7C0B5] mb-1.5 block"
                >
                  SUBJECT / ARCHITECTURE SCOPE *
                </label>
                <Input
                  id="dispatch-subject"
                  placeholder="e.g. Production vLLM Inference Cluster / AI Systems Role"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="bg-[#08080A] border-[#F4F0E8]/15 focus-visible:ring-[#FF4D1C] rounded-xl h-12 text-sm text-[#F4F0E8]"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="dispatch-message"
                  className="font-mono text-[11px] font-semibold text-[#C7C0B5] mb-1.5 block"
                >
                  TECHNICAL BRIEF / MESSAGE *
                </label>
                <Textarea
                  id="dispatch-message"
                  placeholder="Share your inference workload, agent harness goals, engineering role, or walkthrough request..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="bg-[#08080A] border-[#F4F0E8]/15 focus-visible:ring-[#FF4D1C] rounded-xl min-h-[150px] resize-none text-sm text-[#F4F0E8] p-4"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-[#FF4D1C] to-[#F59E0B] text-[#08080A] font-display font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_12px_35px_-10px_rgba(255,77,28,0.5)] hover:opacity-95 transition-opacity disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="font-mono text-xs">
                    TRANSMITTING PAYLOAD...
                  </span>
                ) : (
                  <>
                    <Send size={17} />
                    <span>Dispatch Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Monograph Colophon */}
        <div className="pt-8 border-t border-[#F4F0E8]/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-[#9E988E]">
          <div className="flex items-center gap-2">
            <span className="font-serif italic text-base text-[#F4F0E8]">
              Ahmed
            </span>
            <span className="font-display font-bold text-[#F4F0E8]">
              IBRAHIM
            </span>
            <span>
              • © {new Date().getFullYear()} • Engineered in Islamabad (PKT)
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#14141A] border border-[#F4F0E8]/12 text-[#F4F0E8] hover:border-[#FF4D1C] transition-colors"
          >
            <span>Return to Top</span>
            <ArrowUp size={13} className="text-[#FF4D1C]" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default CommandPortalFooter;
