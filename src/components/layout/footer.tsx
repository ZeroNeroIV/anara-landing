"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Twitter, Github, Linkedin } from "lucide-react";
import { LOGO_URI, SOCIAL_LINKS, NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const socialIcons = {
  twitter: Twitter,
  github: Github,
  linkedin: Linkedin,
};

export function Footer() {
  const t = useTranslations("footer");
  const navT = useTranslations("nav");
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 md:py-16 border-t border-border/50">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background to-transparent opacity-80 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Logo and Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center md:items-start"
          >
            <Link href="/" className="flex items-center gap-3 group mb-4">
              <div className="relative w-10 h-10 overflow-hidden rounded-lg transition-transform duration-300 group-hover:scale-110">
                <div className="absolute inset-0 bg-gradient-to-br from-gold via-sand to-teal opacity-80" />
                <Image
                  src={LOGO_URI}
                  alt="ANARA"
                  fill
                  className="object-contain relative z-10"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
              <span className="text-xl font-bold gradient-text">أنارَ</span>
            </Link>
            <p className="text-sm text-muted-foreground text-center md:text-start">
              {t("tagline")}
            </p>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <h4 className="font-semibold mb-4 text-foreground">
              {navT("features")}
            </h4>
            <nav className="flex flex-col gap-2 items-center">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  className={cn(
                    "text-sm text-muted-foreground transition-colors duration-300",
                    "hover:text-primary"
                  )}
                >
                  {navT(link.key)}
                </Link>
              ))}
            </nav>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center md:items-end"
          >
            <h4 className="font-semibold mb-4 text-foreground">Connect</h4>
            <div className="flex gap-4">
              {Object.entries(SOCIAL_LINKS).map(([key, url]) => {
                const Icon = socialIcons[key as keyof typeof socialIcons];
                return (
                  <Link
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center",
                      "glass transition-all duration-300",
                      "hover:scale-110 hover:bg-primary/20"
                    )}
                    aria-label={key}
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 pt-8 border-t border-border/30 text-center"
        >
          <p className="text-sm text-muted-foreground">
            © {currentYear} ANARA. {t("rights")}.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
