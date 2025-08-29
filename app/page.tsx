"use client"

import type React from "react"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, CalendarDays, BarChart3, Sparkles } from "lucide-react"
import DynamicBackground from "@/components/dynamic-background"

export default function LandingPage() {
  return (
    <main className="font-sans">
      <section className="relative overflow-hidden">
        <DynamicBackground />
        <div className="absolute inset-0 -z-20 bg-gradient-to-br from-blue-600 via-blue-500 to-teal-500 opacity-90 dark:opacity-80" />
        <div className="container mx-auto px-6 py-24 text-center text-white">
          <motion.h1
            className="text-pretty text-4xl font-extrabold md:text-6xl"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            PostPilot AI
          </motion.h1>
          <motion.p
            className="mx-auto mt-4 max-w-xl text-balance text-white/90 md:text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            Manage social posts with AI-driven worthiness detection, smart scheduling, and actionable analytics.
          </motion.p>
          <motion.div
            className="mt-8 flex justify-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Link href="/dashboard">
              <Button className="rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg hover:from-blue-500 hover:to-teal-400">
                Get Started
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-pretty text-2xl font-bold md:text-3xl">Everything you need, in one place</h2>
          <p className="mt-2 text-muted-foreground">
            Analyze, schedule, visualize performance, and optimize with AI insights.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <FeatureCard
            icon={<Brain className="h-6 w-6 text-blue-600" />}
            title="AI Post Analysis"
            desc="Instant worthiness scoring with actionable suggestions."
          />
          <FeatureCard
            icon={<CalendarDays className="h-6 w-6 text-blue-600" />}
            title="Smart Scheduling"
            desc="Plan posts across platforms with an interactive calendar."
          />
          <FeatureCard
            icon={<BarChart3 className="h-6 w-6 text-blue-600" />}
            title="Deep Analytics"
            desc="Visualize likes, comments, and shares with trends."
          />
        </div>

        <div className="mt-12 flex justify-center">
          <Link href="/upload" className="inline-flex items-center gap-2">
            <Button
              variant="outline"
              className="rounded-xl border-blue-200 bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/60"
            >
              <Sparkles className="h-4 w-4 text-blue-600" />
              Try AI Analysis
            </Button>
          </Link>
        </div>
      </section>
    </main>
  )
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Card className="rounded-xl border border-border/60 bg-background/60 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-2">
            {icon}
            <CardTitle className="text-lg">{title}</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="text-muted-foreground">{desc}</CardContent>
      </Card>
    </motion.div>
  )
}
