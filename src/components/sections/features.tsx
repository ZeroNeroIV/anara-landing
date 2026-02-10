"use client";

import { useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { Paintbrush, ScanText, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const features = [
  {
    key: "whiteboard",
    icon: Paintbrush,
    gradient: "from-gold to-sand",
    glowColor: "hover:shadow-gold/30",
  },
  {
    key: "ocr",
    icon: ScanText,
    gradient: "from-teal to-teal-light",
    glowColor: "hover:shadow-teal/30",
  },
  {
    key: "multiplayer",
    icon: Users,
    gradient: "from-sand to-gold",
    glowColor: "hover:shadow-sand/30",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export function Features() {
  const t = useTranslations("features");

  return (
    <section id="features" className="py-24 md:py-32 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-teal/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">{t("title")}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div key={feature.key} variants={cardVariants}>
                <Card
                  className={cn(
                    "h-full transition-all duration-500",
                    "hover:shadow-2xl",
                    feature.glowColor,
                    "group cursor-default"
                  )}
                >
                  <CardHeader className="pb-4">
                    {/* Icon container */}
                    <div
                      className={cn(
                        "w-14 h-14 rounded-xl flex items-center justify-center mb-4",
                        "bg-gradient-to-br",
                        feature.gradient,
                        "transition-transform duration-300 group-hover:scale-110",
                        "shadow-lg"
                      )}
                    >
                      <Icon className="w-7 h-7 text-navy" />
                    </div>
                    <CardTitle className="text-xl md:text-2xl">
                      {t(`${feature.key}.title`)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {t(`${feature.key}.description`)}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
