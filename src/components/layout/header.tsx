"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { LOGO_URI, NAV_LINKS } from "@/lib/constants";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageToggle } from "@/components/language-toggle";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations("nav");

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-lg transition-transform duration-300 group-hover:scale-110">
              {/* Placeholder for logo - shows a gold gradient when no logo */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold via-sand to-teal opacity-80" />
              <Image
                src={LOGO_URI}
                alt="ANARA"
                fill
                className="object-contain relative z-10"
                onError={(e) => {
                  // Hide the image if it fails to load
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
            <span className="text-xl md:text-2xl font-bold gradient-text hidden sm:block">
              أنارَ
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-300",
                  "text-foreground/80 hover:text-primary",
                  "relative after:absolute after:bottom-0 after:left-0 after:h-0.5",
                  "after:w-0 after:bg-primary after:transition-all after:duration-300",
                  "hover:after:w-full"
                )}
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </motion.header>
  );
}
