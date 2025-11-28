"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  }

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10,
      },
    },
    tap: {
      scale: 0.95,
    },
  }

  const companyVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: (i: number) => ({
      opacity: 0.6,
      y: 0,
      transition: {
        delay: 1 + i * 0.1,
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    }),
    hover: {
      opacity: 1,
      y: -5,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 10,
      },
    },
  }

  return (
    <main className="min-h-screen bg-hero-background flex items-center justify-center px-6">
      <motion.div
        className="max-w-5xl w-full text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow text */}
        <motion.p
          variants={itemVariants}
          className="text-hero-accent text-sm font-medium tracking-wide uppercase mb-6"
        >
          Enterprise-Grade SaaS Solution
        </motion.p>

        {/* Main heading */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight text-balance"
        >
          Transform Your Business with Modern Technology
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-hero-subtext mb-10 max-w-3xl mx-auto leading-relaxed text-pretty"
        >
          Empower your team to innovate faster with our powerful platform. Streamline workflows, boost productivity, and
          scale with confidence.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
            <Button size="lg" className="text-lg px-8 py-6 bg-white text-hero-background hover:bg-white/90 font-semibold">
              Start Free Trial
            </Button>
          </motion.div>
          <motion.div variants={buttonVariants} whileHover="hover" whileTap="tap">
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-white/30 text-white hover:bg-white/10 hover:text-white font-semibold bg-transparent"
            >
              Watch Demo
            </Button>
          </motion.div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div variants={itemVariants} className="mt-16 pt-8 border-t border-white/10">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="text-hero-subtext text-sm mb-4"
          >
            Trusted by industry leaders
          </motion.p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {["Company A", "Company B", "Company C", "Company D"].map((company, i) => (
              <motion.span
                key={company}
                custom={i}
                variants={companyVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                className="text-white font-semibold text-lg cursor-default"
              >
                {company}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </main>
  )
}
