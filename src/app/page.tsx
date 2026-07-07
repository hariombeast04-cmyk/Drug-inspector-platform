'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { ArrowRight, BookOpen, TrendingUp, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">Drug Inspector 26</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/exams" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
              Exams
            </Link>
            <Link href="/rankings" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
              Rankings
            </Link>
            <Link href="/auth" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
              Sign In
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h1 className="font-display font-bold text-5xl lg:text-6xl text-foreground leading-tight">
              Master the Drug Inspector Exam
            </h1>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Practice with our comprehensive test series. Real-time scoring, instant feedback, and compete on All-India Rankings.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/exams">
              <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                Start Practicing
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/rankings">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                View Rankings
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-8">
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">100+</div>
              <p className="text-sm text-foreground/70">Questions</p>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-accent">5K+</div>
              <p className="text-sm text-foreground/70">Active Users</p>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-primary">All India</div>
              <p className="text-sm text-foreground/70">Rankings</p>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4"
        >
          {[
            {
              icon: <BookOpen className="w-6 h-6" />,
              title: "Comprehensive Tests",
              description: "Multiple test series covering all topics"
            },
            {
              icon: <TrendingUp className="w-6 h-6" />,
              title: "Real-Time Scoring",
              description: "Instant score calculation with detailed breakdown"
            },
            {
              icon: <Users className="w-6 h-6" />,
              title: "All-India Rankings",
              description: "Compete with thousands of aspirants"
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
              className="flex gap-4 p-4 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
            >
              <div className="text-primary flex-shrink-0">{feature.icon}</div>
              <div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm text-foreground/70">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </main>

      {/* CTA Section */}
      <section className="bg-primary/5 border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-6">
          <h2 className="font-display font-bold text-3xl text-foreground">
            Ready to ace your exam?
          </h2>
          <p className="text-foreground/70 max-w-2xl mx-auto">
            Join thousands of aspirants practicing with our platform. Start your journey towards success today.
          </p>
          <Link href="/exams">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Take First Test Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
