import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Contrast,
  Copy,
  FileText,
  Layers,
  Search,
  Terminal,
  X,
} from "lucide-react";
import {
  flagshipSystems,
  profileData,
  type PolarityMode,
} from "@/data/portfolioData";
import { useToast } from "@/hooks/use-toast";

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  onChangePolarity: (mode: PolarityMode) => void;
  onRequestWalkthrough: (subject: string) => void;
}

interface CommandAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: typeof Terminal;
  run: () => void;
}

const CommandPaletteModal = ({
  open,
  onClose,
  onOpenResume,
  onChangePolarity,
  onRequestWalkthrough,
}: CommandPaletteModalProps) => {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const jumpTo = (hash: string) => {
    onClose();
    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const actions = useMemo<CommandAction[]>(() => {
    const base: CommandAction[] = [
      {
        id: "open-resume",
        group: "QUICK ACTIONS",
        label: "Open Auto-Synced Resume.pdf Viewer",
        hint: "PDF / Download",
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: "copy-email",
        group: "QUICK ACTIONS",
        label: `Copy Email (${profileData.email})`,
        hint: "Clipboard",
        icon: Copy,
        run: () => {
          navigator.clipboard.writeText(profileData.email);
          toast({ title: "Copied Email", description: profileData.email });
          onClose();
        },
      },
      {
        id: "copy-phone",
        group: "QUICK ACTIONS",
        label: `Copy Primary Phone (${profileData.primaryPhone})`,
        hint: "Clipboard",
        icon: Copy,
        run: () => {
          navigator.clipboard.writeText(profileData.primaryPhone);
          toast({
            title: "Copied Phone Number",
            description: profileData.primaryPhone,
          });
          onClose();
        },
      },
      {
        id: "nav-workbench",
        group: "NAVIGATION",
        label: "Jump to 02 // vLLM & 1.58-Bit Quantization Oscilloscope",
        hint: "Section",
        icon: Terminal,
        run: () => jumpTo("workbench"),
      },
      {
        id: "nav-llm-stack",
        group: "NAVIGATION",
        label: "Jump to 03 // Models, Inference Engines & Agent Harnesses",
        hint: "Section",
        icon: Layers,
        run: () => jumpTo("llm-stack"),
      },
      {
        id: "nav-systems",
        group: "NAVIGATION",
        label: "Jump to 04 // Flagship Production Systems & Archive",
        hint: "Section",
        icon: Layers,
        run: () => jumpTo("systems"),
      },
      {
        id: "nav-career",
        group: "NAVIGATION",
        label: "Jump to 05 // Career (DataQuartz) & Honors",
        hint: "Section",
        icon: Layers,
        run: () => jumpTo("career"),
      },
      {
        id: "nav-dispatch",
        group: "NAVIGATION",
        label: "Jump to 06 // Command Portal & Direct Dispatch",
        hint: "Section",
        icon: Terminal,
        run: () => jumpTo("dispatch"),
      },
      {
        id: "theme-hybrid",
        group: "POLARITY THEME",
        label: "Polarity: Dual Editorial Chapters (Obsidian + Warm Stone)",
        hint: "Default",
        icon: Contrast,
        run: () => {
          onChangePolarity("hybrid");
          onClose();
        },
      },
      {
        id: "theme-dark",
        group: "POLARITY THEME",
        label: "Polarity: Pure Cinema Obsidian Dark",
        hint: "Dark",
        icon: Contrast,
        run: () => {
          onChangePolarity("dark");
          onClose();
        },
      },
      {
        id: "theme-light",
        group: "POLARITY THEME",
        label: "Polarity: Pure Warm Archival Stone",
        hint: "Light",
        icon: Contrast,
        run: () => {
          onChangePolarity("light");
          onClose();
        },
      },
    ];

    const projectActions: CommandAction[] = flagshipSystems.map((sys) => ({
      id: `proj-${sys.id}`,
      group: "FLAGSHIP SYSTEMS",
      label: `${sys.index} // ${sys.title} — ${sys.subtitle}`,
      hint: sys.repoUrl ? "GitHub ↗" : "Walkthrough",
      icon: ArrowUpRight,
      run: () => {
        onClose();
        if (sys.repoUrl) {
          window.open(sys.repoUrl, "_blank", "noopener,noreferrer");
        } else {
          onRequestWalkthrough(
            `Architecture Walkthrough Request: ${sys.title}`
          );
        }
      },
    }));

    return [...base, ...projectActions];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            className="w-full max-w-xl rounded-2xl bg-[#111116] text-[#F4F0E8] border border-[#F4F0E8]/15 shadow-2xl overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#F4F0E8]/10">
              <Search size={16} className="text-[#FF4D1C] shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search systems, vLLM, MCP, Resume, polarity, contact..."
                className="w-full bg-transparent text-sm text-[#F4F0E8] placeholder:text-[#9E988E] focus:outline-none font-mono"
              />
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded bg-[#1B1B24] text-[#9E988E] hover:text-[#F4F0E8]"
              >
                <X size={15} />
              </button>
            </div>

            {/* Action Results */}
            <div className="max-h-[360px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center font-mono text-xs text-[#9E988E]">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                        active
                          ? "bg-[#FF4D1C] text-[#08080A] font-semibold"
                          : "text-[#EAE4DA] hover:bg-[#191922]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          size={15}
                          className={
                            active ? "text-[#08080A]" : "text-[#FF4D1C]"
                          }
                        />
                        <span className="text-xs sm:text-sm truncate">
                          {item.label}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-[10px] px-2 py-0.5 rounded shrink-0 ${
                          active
                            ? "bg-[#08080A]/15 text-[#08080A] font-bold"
                            : "bg-[#1A1A22] text-[#9E988E]"
                        }`}
                      >
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 bg-[#0B0B0F] border-t border-[#F4F0E8]/10 flex items-center justify-between font-mono text-[10px] text-[#9E988E]">
              <span>↑↓ Navigate • Enter Select • Esc Close</span>
              <span className="text-[#D9F938]">AHMED.CMD // v2.6</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPaletteModal;
