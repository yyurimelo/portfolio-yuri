"use client";

import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa6";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { siteConfig } from "@/config/site";

const socialIcons = {
  LinkedIn: FaLinkedinIn,
  GitHub: FaGithub,
  Instagram: FaInstagram,
} as const;

const channels = [
  {
    label: "E-mail",
    value: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}`,
    icon: Mail,
  },
  {
    label: "WhatsApp",
    value: siteConfig.contact.phoneLabel,
    href: siteConfig.contact.whatsapp,
    icon: MessageCircle,
  },
  ...siteConfig.socials.map((social) => ({
    label: social.label,
    value: social.handle,
    href: social.href,
    icon: socialIcons[social.label],
  })),
];

type ContactDialogProps = {
  /** Element that opens the dialog. Rendered as the trigger itself. */
  children?: React.ReactElement;
  /** Controlled mode, for callers that open the dialog themselves. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function ContactDialog({ children, open, onOpenChange }: ContactDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {children && <DialogTrigger render={children} />}
      <DialogContent className="gap-6 rounded-3xl p-6 sm:max-w-md">
        <DialogHeader className="gap-1">
          <DialogTitle className="font-serif text-3xl font-normal italic">
            Vamos conversar?
          </DialogTitle>
          <DialogDescription>
            Escolha o canal que preferir. Respondo rápido.
          </DialogDescription>
        </DialogHeader>

        <ul className="divide-y divide-border">
          {channels.map(({ label, value, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center gap-4 py-3.5 outline-none focus-visible:text-brand"
              >
                <span className="grid size-10 place-items-center rounded-full bg-muted transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="flex flex-1 flex-col">
                  <span className="text-xs text-muted-foreground">{label}</span>
                  <span className="font-medium">{value}</span>
                </span>
                <ArrowUpRight
                  className="size-4 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
