"use client";

import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import PhoneIcon from "@mui/icons-material/Phone";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";
import TelegramIcon from "@mui/icons-material/Telegram";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import CloseIcon from "@mui/icons-material/Close";
import { ease, Logo } from "@/components/ui";

export const contacts = [
  {
    Icon: PhoneIcon,
    label: "Phone",
    value: "+998 77 756 78 82",
    href: "tel:+998777567882",
  },
  {
    Icon: AlternateEmailIcon,
    label: "Gmail",
    value: "asilbekabdugafforov7@gmail.com",
    href: "mailto:asilbekabdugafforov7@gmail.com",
  },
  {
    Icon: TelegramIcon,
    label: "Telegram",
    value: "@asilbek_nt",
    href: "https://t.me/asilbek_nt",
  },
  {
    Icon: LinkedInIcon,
    label: "LinkedIn",
    value: "asilbek-abdugafforov",
    href: "https://www.linkedin.com/in/asilbek-abdugafforov",
  },
];

const ContactContext = createContext<() => void>(() => {});

// Any component can open the contact popup with useContact()().
export const useContact = () => useContext(ContactContext);

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease } },
};

export function ContactProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <ContactContext.Provider value={() => setOpen(true)}>
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            data-lenis-prevent
            className="fixed inset-0 z-[1400] flex items-end justify-center bg-black/40 p-3 backdrop-blur-md sm:items-center sm:p-6"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Contact me"
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="rim w-full max-w-[460px] rounded-[30px] p-2"
            >
              <div className="rounded-[24px] bg-white p-6 sm:p-7">
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <Logo className="mb-4 h-9 w-9" />
                    <h2 className="display text-[32px]">
                      Let&apos;s talk<span className="text-accent">.</span>
                    </h2>
                    <p className="mono mt-1 text-[14px] text-accent">From nothing to everything!</p>
                  </div>
                  <button
                    onClick={() => setOpen(false)}
                    aria-label="Close"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-background transition-transform hover:rotate-90"
                  >
                    <CloseIcon sx={{ fontSize: 18 }} />
                  </button>
                </div>

                <motion.ul variants={list} initial="hidden" animate="show" className="space-y-2">
                  {contacts.map(({ Icon, label, value, href }) => (
                    <motion.li key={label} variants={item}>
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 rounded-2xl border border-line bg-background p-3 transition-colors hover:border-black hover:bg-black hover:text-white"
                      >
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-black text-white transition-colors group-hover:bg-accent">
                          <Icon sx={{ fontSize: 20 }} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="mono block text-[11px] uppercase text-muted group-hover:text-white/60">
                            {label}
                          </span>
                          <span className="block truncate text-[15px] font-medium">{value}</span>
                        </span>
                        <ArrowOutwardIcon sx={{ fontSize: 18 }} className="transition-transform group-hover:rotate-45" />
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ContactContext.Provider>
  );
}
