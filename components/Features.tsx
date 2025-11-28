"use client"

import type React from "react"
import { Zap, Shield, Rocket } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"

interface FeatureItem {
  icon: React.ReactNode
  title: string
  description: string
}

const features: FeatureItem[] = [
  {
    icon: <Zap className="w-10 h-10 text-hero-accent" />,
    title: "Lightning Fast",
    description:
      "Experience blazing-fast performance with our optimized infrastructure. Deploy and scale instantly with zero downtime.",
  },
  {
    icon: <Shield className="w-10 h-10 text-hero-accent" />,
    title: "Enterprise Security",
    description:
      "Bank-level encryption and compliance with industry standards. Your data is protected with advanced security measures.",
  },
  {
    icon: <Rocket className="w-10 h-10 text-hero-accent" />,
    title: "Rapid Deployment",
    description:
      "Go from idea to production in minutes, not days. Streamline your workflow with automated deployment pipelines.",
  },
]

export function Features() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.6,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  }

  const iconVariants = {
    hover: {
      scale: 1.1,
      rotate: [0, -10, 10, -10, 0],
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 10,
      },
    },
  }

  return (
    <section ref={ref} className="py-24 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={headerVariants}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Powerful Features for Modern Teams
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Everything you need to build, deploy, and scale your applications with confidence and speed.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div key={index} variants={cardVariants}>
              <motion.div
                whileHover={{
                  y: -10,
                  transition: {
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  },
                }}
              >
                <Card
                  className={cn(
                    "border-border hover:border-hero-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-hero-accent/10",
                    "bg-card/50 backdrop-blur-sm h-full",
                  )}
                >
                  <CardContent className="pt-6 flex flex-col items-center text-center gap-4">
                    <motion.div
                      className="p-3 rounded-lg bg-hero-accent/10"
                      variants={iconVariants}
                      whileHover="hover"
                    >
                      {feature.icon}
                    </motion.div>
                    <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
