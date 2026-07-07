'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { CheckCircle, XCircle, SkipForward, ArrowRight, Share2 } from 'lucide-react';

interface ExamResult {
  examId: string;
  score: number;
  timeTaken: number;
  userAnswers: Array<{ questionId: string; answer: string | null; isReviewed: boolean }>;
  totalQuestions: number;
}

const MOCK_QUESTIONS = [
  { id: '1', number: 1, correctAnswer: 'b', explanation: 'Explanation about the correct answer...' },
  { id: '2', number: 2, correctAnswer: 'b', explanation: 'Explanation about the correct answer...' },
  { id: '3', number: 3, correctAnswer: 'a', explanation: 'Explanation about the correct answer...' },
  { id: '4', number: 4, correctAnswer: 'b', explanation: 'Explanation about the correct answer...' },
];

export default function ResultsPage() {
  const params = useParams();
  const examId = params.id as string;
  const [results, setResults] = useState<ExamResult | null>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null);
  const [percentile, setPercentile] = useState(0);

  useEffect(() => {
    const storedResults = sessionStorage.getItem('examResults');
    if (storedResults) {
      setResults(JSON.parse(storedResults));
    }
  }, []);

  useEffect(() => {
    // Mock percentile calculation - generate it once on mount
    setPercentile(Math.floor(Math.random() * 40) + 50);
  }, []);

  if (!results) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-foreground/70">Loading results...</p>
        </div>
      </div>
    );
  }

  const correctCount = results.userAnswers.filter(
    (answer, idx) => answer.answer === MOCK_QUESTIONS[idx]?.correctAnswer
  ).length;
  const incorrectCount = results.userAnswers.filter(
    (answer, idx) => answer.answer && answer.answer !== MOCK_QUESTIONS[idx]?.correctAnswer
  ).length;
  const unansweredCount = results.userAnswers.filter(a => a.answer === null).length;

  const minutesTaken = Math.floor(results.timeTaken / 60);
  const secondsTaken = results.timeTaken % 60;

  const isPassed = results.score >= 60; // Assuming 60% is passing

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/exams" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            ← Back to Exams
          </Link>
          <h1 className="font-display font-bold text-lg text-foreground">Exam Results</h1>
          <div></div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`rounded-lg border-2 p-12 text-center mb-12 ${
            isPassed
              ? 'bg-accent/10 border-accent/50'
              : 'bg-destructive/10 border-destructive/50'
          }`}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="flex justify-center mb-6"
          >
            {isPassed ? (
              <CheckCircle className="w-16 h-16 text-accent" />
            ) : (
              <XCircle className="w-16 h-16 text-destructive" />
            )}
          </motion.div>

          <h2 className="font-display font-bold text-4xl mb-2 text-foreground">
            {results.score}%
          </h2>
          <p className="text-lg font-semibold mb-4">
            {isPassed ? '🎉 Congratulations! You Passed!' : 'Better luck next time!'}
          </p>
          <p className="text-foreground/70">
            {isPassed ? 'Great performance!' : 'Keep practicing to improve your score.'}
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12"
        >
          {[
            { label: 'Correct', value: correctCount, icon: <CheckCircle className="w-5 h-5 text-accent" /> },
            { label: 'Incorrect', value: incorrectCount, icon: <XCircle className="w-5 h-5 text-destructive" /> },
            { label: 'Unanswered', value: unansweredCount, icon: <SkipForward className="w-5 h-5 text-muted-foreground" /> },
            { label: 'Time Taken', value: `${minutesTaken}m ${secondsTaken}s`, icon: null },
            { label: 'Percentile', value: `${percentile}th`, icon: null },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + idx * 0.05 }}
              className="bg-background rounded-lg border border-border p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-foreground/70">{stat.label}</span>
                {stat.icon}
              </div>
              <p className="font-bold text-2xl text-foreground">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Answer Review */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-background rounded-lg border border-border p-8 mb-8"
        >
          <h3 className="font-display font-bold text-2xl mb-6 text-foreground">Answer Review</h3>

          <div className="space-y-3">
            {results.userAnswers.map((answer, idx) => {
              const question = MOCK_QUESTIONS[idx];
              const isCorrect = answer.answer === question?.correctAnswer;
              const isAnswered = answer.answer !== null;

              return (
                <button
                  key={idx}
                  onClick={() => setSelectedQuestion(selectedQuestion === idx ? null : idx)}
                  className={`w-full p-4 rounded-lg border transition-all text-left ${
                    selectedQuestion === idx
                      ? 'border-primary bg-primary/5'
                      : isCorrect
                        ? 'border-accent/50 bg-accent/5 hover:border-accent'
                        : isAnswered
                          ? 'border-destructive/50 bg-destructive/5 hover:border-destructive'
                          : 'border-border bg-background hover:border-muted-foreground'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-mono text-foreground/70">Q{question?.number}</span>
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-accent" />
                      ) : isAnswered ? (
                        <XCircle className="w-5 h-5 text-destructive" />
                      ) : (
                        <SkipForward className="w-5 h-5 text-muted-foreground" />
                      )}
                      <span className="text-sm text-foreground/70">
                        {isCorrect ? 'Correct' : isAnswered ? 'Incorrect' : 'Unanswered'}
                      </span>
                    </div>
                    {answer.isReviewed && (
                      <span className="text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 px-2 py-1 rounded">
                        Reviewed
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/exams" className="flex-1">
            <Button className="w-full bg-primary hover:bg-primary/90">
              <ArrowRight className="w-4 h-4 mr-2" />
              Back to Tests
            </Button>
          </Link>
          <Link href="/rankings" className="flex-1">
            <Button variant="outline" className="w-full">
              View Rankings
            </Button>
          </Link>
          <Button variant="outline" className="w-full">
            <Share2 className="w-4 h-4 mr-2" />
            Share Score
          </Button>
        </motion.div>
      </main>
    </div>
  );
}
