'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { BookOpen, TrendingUp, Award, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface RankingEntry {
  rank: number;
  userName: string;
  city: string;
  score: number;
  percentile: number;
  attempts: number;
  timeTaken: number;
  isCurrentUser?: boolean;
}

// Mock ranking data
const MOCK_RANKINGS: RankingEntry[] = [
  { rank: 1, userName: 'Rajesh Kumar', city: 'Mumbai', score: 92, percentile: 99, attempts: 1, timeTaken: 105 },
  { rank: 2, userName: 'Priya Singh', city: 'Delhi', score: 88, percentile: 95, attempts: 2, timeTaken: 118 },
  { rank: 3, userName: 'Amit Patel', city: 'Bangalore', score: 85, percentile: 92, attempts: 1, timeTaken: 115 },
  { rank: 4, userName: 'You', city: 'Your City', score: 72, percentile: 75, attempts: 1, timeTaken: 125, isCurrentUser: true },
  { rank: 5, userName: 'Neha Sharma', city: 'Chennai', score: 80, percentile: 88, attempts: 3, timeTaken: 120 },
  { rank: 6, userName: 'Vikram Das', city: 'Pune', score: 78, percentile: 85, attempts: 2, timeTaken: 128 },
  { rank: 7, userName: 'Anjali Verma', city: 'Kolkata', score: 75, percentile: 80, attempts: 1, timeTaken: 130 },
  { rank: 8, userName: 'Sanjay Gupta', city: 'Hyderabad', score: 71, percentile: 72, attempts: 4, timeTaken: 135 },
  { rank: 9, userName: 'Deepak Kumar', city: 'Jaipur', score: 68, percentile: 65, attempts: 2, timeTaken: 140 },
  { rank: 10, userName: 'Mehta Nisha', city: 'Ahmedabad', score: 65, percentile: 60, attempts: 1, timeTaken: 145 },
];

const EXAMS = [
  { id: '1', name: 'Full Test Series 1' },
  { id: '2', name: 'Pharmacology & Drug Analysis' },
  { id: '3', name: 'Drug Legislation' },
  { id: '4', name: 'Quality Control' },
];

export default function RankingsPage() {
  const [selectedExam, setSelectedExam] = useState('1');
  const [rankings, setRankings] = useState(MOCK_RANKINGS);

  const currentUserRank = rankings.find(r => r.isCurrentUser);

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
            <Link href="/exams" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
              Exams
            </Link>
            <Link href="/auth" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
              Profile
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="font-display font-bold text-4xl text-foreground mb-2">
            All-India Rankings
          </h1>
          <p className="text-foreground/70">
            See how you rank against aspirants across India
          </p>
        </motion.div>

        {/* Current User Stats */}
        {currentUserRank && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/50 rounded-lg p-8 mb-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Award className="w-8 h-8 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-foreground/70">Your Rank</p>
                  <p className="text-4xl font-bold text-foreground">{currentUserRank.rank}</p>
                </div>
              </div>

              <div>
                <p className="text-sm text-foreground/70">Score</p>
                <p className="text-4xl font-bold text-accent">{currentUserRank.score}%</p>
              </div>

              <div>
                <p className="text-sm text-foreground/70">Percentile</p>
                <p className="text-4xl font-bold text-primary">{currentUserRank.percentile}th</p>
              </div>

              <div>
                <p className="text-sm text-foreground/70">Attempts</p>
                <p className="text-4xl font-bold text-foreground">{currentUserRank.attempts}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Exam Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-8 p-4 bg-background rounded-lg border border-border"
        >
          <div className="flex items-center gap-2 text-foreground/70">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">Filter by Exam:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {EXAMS.map(exam => (
              <button
                key={exam.id}
                onClick={() => setSelectedExam(exam.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedExam === exam.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-secondary/80'
                }`}
              >
                {exam.name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Rankings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-background rounded-lg border border-border overflow-hidden"
        >
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-4 bg-secondary border-b border-border font-semibold text-foreground/70 text-sm sticky top-16 z-40">
            <div className="col-span-1">Rank</div>
            <div className="col-span-4">Name</div>
            <div className="col-span-2">City</div>
            <div className="col-span-2">Score</div>
            <div className="col-span-2">Percentile</div>
            <div className="col-span-1">Attempts</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-border">
            {rankings.map((entry, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`grid grid-cols-12 gap-4 p-4 items-center hover:bg-secondary/50 transition-colors ${
                  entry.isCurrentUser ? 'bg-accent/5 border-l-4 border-accent' : ''
                }`}
              >
                {/* Rank */}
                <div className="col-span-1">
                  <div className="flex items-center justify-center">
                    {entry.rank <= 3 ? (
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                        entry.rank === 1 ? 'bg-yellow-500' : entry.rank === 2 ? 'bg-gray-400' : 'bg-orange-500'
                      }`}>
                        {entry.rank}
                      </div>
                    ) : (
                      <span className="font-semibold text-foreground">{entry.rank}</span>
                    )}
                  </div>
                </div>

                {/* Name */}
                <div className="col-span-4">
                  <div>
                    <p className="font-semibold text-foreground">{entry.userName}</p>
                    {entry.isCurrentUser && (
                      <p className="text-xs text-accent font-medium">You</p>
                    )}
                  </div>
                </div>

                {/* City */}
                <div className="col-span-2 text-foreground/70">
                  {entry.city}
                </div>

                {/* Score */}
                <div className="col-span-2">
                  <span className="font-bold text-lg text-foreground">{entry.score}%</span>
                </div>

                {/* Percentile */}
                <div className="col-span-2">
                  <span className="font-semibold text-primary">{entry.percentile}th</span>
                </div>

                {/* Attempts */}
                <div className="col-span-1 text-center text-foreground">
                  {entry.attempts}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-8 p-4 bg-background rounded-lg border border-border"
        >
          <p className="text-sm text-foreground/70">
            <span className="font-semibold text-foreground">Note:</span> Rankings are based on highest score achieved. In case of a tie, candidates with faster completion times rank higher.
          </p>
        </motion.div>
      </main>
    </div>
  );
}
