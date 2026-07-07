'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { Clock, BookOpen, Target, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

// Mock exam data - replace with API call later
const MOCK_EXAMS = [
  {
    id: '1',
    title: 'Drug Inspector Full Test - Series 1',
    description: 'Complete mock test covering all topics from the exam syllabus',
    duration: 120,
    totalQuestions: 100,
    passingScore: 60,
    attempted: true,
    bestScore: 72,
    attempts: 3
  },
  {
    id: '2',
    title: 'Pharmacology & Drug Analysis',
    description: 'Focus on pharmacology and drug analysis concepts',
    duration: 90,
    totalQuestions: 75,
    passingScore: 50,
    attempted: false,
    bestScore: 0,
    attempts: 0
  },
  {
    id: '3',
    title: 'Drug Legislation & Regulations',
    description: 'Test your knowledge on drug laws and regulations',
    duration: 60,
    totalQuestions: 50,
    passingScore: 40,
    attempted: true,
    bestScore: 85,
    attempts: 2
  },
  {
    id: '4',
    title: 'Quality Control & Analysis',
    description: 'Quality control methods and analytical techniques',
    duration: 90,
    totalQuestions: 75,
    passingScore: 50,
    attempted: false,
    bestScore: 0,
    attempts: 0
  },
];

export default function ExamsPage() {
  const [exams, setExams] = useState(MOCK_EXAMS);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">Drug Inspector 26</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/rankings" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
              Rankings
            </Link>
            <Link href="/auth" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
              Profile
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="font-display font-bold text-4xl text-foreground mb-2">
            Exam Series
          </h1>
          <p className="text-foreground/70">
            Choose from our comprehensive collection of tests and start practicing
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          <div className="bg-background rounded-lg border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">Total Tests</p>
                <p className="text-3xl font-bold text-foreground mt-1">{exams.length}</p>
              </div>
              <BookOpen className="w-12 h-12 text-primary/20" />
            </div>
          </div>
          <div className="bg-background rounded-lg border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">Tests Attempted</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  {exams.filter(e => e.attempted).length}
                </p>
              </div>
              <Target className="w-12 h-12 text-accent/20" />
            </div>
          </div>
          <div className="bg-background rounded-lg border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">Best Score</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  {Math.max(...exams.map(e => e.bestScore))}%
                </p>
              </div>
              <Target className="w-12 h-12 text-primary/20" />
            </div>
          </div>
        </motion.div>

        {/* Exam Cards */}
        <div className="space-y-4">
          {exams.map((exam, idx) => (
            <motion.div
              key={exam.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + idx * 0.05 }}
              className="bg-background rounded-lg border border-border hover:border-primary/50 transition-all hover:shadow-md p-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                {/* Left Section */}
                <div className="flex-1 space-y-2">
                  <h3 className="font-semibold text-lg text-foreground">
                    {exam.title}
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    {exam.description}
                  </p>
                  
                  {/* Details */}
                  <div className="flex flex-wrap gap-6 pt-2">
                    <div className="flex items-center gap-2 text-foreground/70">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{exam.duration} mins</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/70">
                      <BookOpen className="w-4 h-4" />
                      <span className="text-sm">{exam.totalQuestions} questions</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/70">
                      <Target className="w-4 h-4" />
                      <span className="text-sm">Pass: {exam.passingScore}%</span>
                    </div>
                  </div>

                  {/* Attempt Info */}
                  {exam.attempted && (
                    <div className="pt-3 border-t border-border flex gap-6 pt-4">
                      <div>
                        <p className="text-xs text-foreground/70">Best Score</p>
                        <p className="text-lg font-bold text-accent">{exam.bestScore}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-foreground/70">Attempts</p>
                        <p className="text-lg font-bold text-foreground">{exam.attempts}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right Section - Button */}
                <div className="flex flex-col gap-3 w-full lg:w-auto">
                  <Link href={`/exam/${exam.id}`} className="w-full">
                    <Button className="w-full bg-primary hover:bg-primary/90">
                      {exam.attempted ? 'Take Again' : 'Start Test'}
                    </Button>
                  </Link>
                  {exam.attempted && (
                    <Link href={`/results/${exam.id}`} className="w-full">
                      <Button variant="outline" className="w-full">
                        View Results
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
