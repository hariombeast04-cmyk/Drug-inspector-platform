'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { CountdownTimer } from '@/components/countdown-timer';
import { ChevronLeft, ChevronRight, Flag, Loader2 } from 'lucide-react';

// Mock question data
const MOCK_QUESTIONS = [
  {
    id: '1',
    number: 1,
    text: 'Which of the following is NOT a function of the FDA?',
    options: {
      a: 'Drug approval and safety monitoring',
      b: 'International trade negotiations for pharmaceuticals',
      c: 'Inspection of manufacturing facilities',
      d: 'Post-marketing surveillance'
    },
    correctAnswer: 'b',
    explanation: 'The FDA does not handle international trade negotiations. That falls under other government bodies. The FDA is responsible for drug approval, safety monitoring, facility inspections, and post-marketing surveillance.'
  },
  {
    id: '2',
    number: 2,
    text: 'What is the primary purpose of bioavailability studies?',
    options: {
      a: 'To determine drug metabolism',
      b: 'To assess the rate and extent of drug absorption',
      c: 'To measure drug half-life',
      d: 'To identify drug interactions'
    },
    correctAnswer: 'b',
    explanation: 'Bioavailability studies measure the rate and extent to which the active ingredient becomes available at the site of action. This is crucial for determining the efficacy of drug formulations.'
  },
  {
    id: '3',
    number: 3,
    text: 'Which schedule of drugs includes narcotics and hallucinogens?',
    options: {
      a: 'Schedule I',
      b: 'Schedule II',
      c: 'Schedule III',
      d: 'Schedule IV'
    },
    correctAnswer: 'a',
    explanation: 'Schedule I drugs have high abuse potential and no currently accepted medical use. They include narcotics, hallucinogens, and other dangerous drugs.'
  },
  {
    id: '4',
    number: 4,
    text: 'What is the standard method for validating analytical methods?',
    options: {
      a: 'Stability testing only',
      b: 'Accuracy, precision, and selectivity testing',
      c: 'Shelf-life determination',
      d: 'Visual inspection'
    },
    correctAnswer: 'b',
    explanation: 'Analytical method validation includes testing for accuracy (correctness), precision (reproducibility), and selectivity (specificity). These are the standard parameters used to validate analytical methods.'
  }
];

interface UserAnswer {
  questionId: string;
  answer: string | null;
  isReviewed: boolean;
}

export default function ExamPage() {
  const router = useRouter();
  const params = useParams();
  const examId = params.id as string;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>(
    MOCK_QUESTIONS.map(q => ({ questionId: q.id, answer: null, isReviewed: false }))
  );
  const [timeUp, setTimeUp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [examStartTime, setExamStartTime] = useState<number | null>(null);

  useEffect(() => {
    setExamStartTime(Date.now());
  }, []);

  const currentQuestion = MOCK_QUESTIONS[currentQuestionIndex];
  const examDurationSeconds = 120 * 60; // 2 hours in seconds

  const handleAnswerSelect = (option: string) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex].answer = option;
    setUserAnswers(newAnswers);
  };

  const handleReviewToggle = () => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestionIndex].isReviewed = !newAnswers[currentQuestionIndex].isReviewed;
    setUserAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < MOCK_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleJumpToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  const handleSubmitExam = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const calculateTimeTaken = () => {
      if (!examStartTime) return 0;
      return Math.floor((Date.now() - examStartTime) / 1000);
    };

    const timeTaken = calculateTimeTaken();
    const score = calculateScore();

    // Store results and redirect
    sessionStorage.setItem('examResults', JSON.stringify({
      examId,
      score,
      timeTaken,
      userAnswers,
      totalQuestions: MOCK_QUESTIONS.length
    }));

    router.push(`/exam/${examId}/results`);
  };

  const calculateScore = () => {
    const correctAnswers = userAnswers.filter(
      (answer, idx) => answer.answer === MOCK_QUESTIONS[idx].correctAnswer
    ).length;
    return Math.round((correctAnswers / MOCK_QUESTIONS.length) * 100);
  };

  const answeredCount = userAnswers.filter(a => a.answer !== null).length;
  const reviewedCount = userAnswers.filter(a => a.isReviewed).length;

  if (timeUp && !isSubmitting) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center space-y-6">
          <h1 className="font-display font-bold text-4xl text-foreground">Time's Up!</h1>
          <p className="text-foreground/70">Your exam has been automatically submitted.</p>
          <Button
            onClick={handleSubmitExam}
            disabled={isSubmitting}
            className="bg-primary hover:bg-primary/90"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              'View Results'
            )}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Timer */}
      <div className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <CountdownTimer
            totalSeconds={examDurationSeconds}
            onTimeUp={() => setTimeUp(true)}
            isActive={!timeUp}
          />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Question Panel */}
          <div className="lg:col-span-3 space-y-6">
            {/* Progress */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-secondary rounded-lg p-4 border border-border"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-foreground">
                  Question {currentQuestion.number} of {MOCK_QUESTIONS.length}
                </span>
                <span className="text-sm text-foreground/70">
                  {answeredCount} answered, {reviewedCount} marked
                </span>
              </div>
              <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-accent"
                  animate={{ width: `${((currentQuestionIndex + 1) / MOCK_QUESTIONS.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>

            {/* Question Card */}
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-background rounded-lg border border-border p-8 space-y-6"
            >
              {/* Question Text */}
              <div>
                <h2 className="font-semibold text-lg text-foreground mb-2">
                  {currentQuestion.text}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {Object.entries(currentQuestion.options).map(([key, text]) => (
                  <button
                    key={key}
                    onClick={() => handleAnswerSelect(key)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      userAnswers[currentQuestionIndex].answer === key
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-background hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                          userAnswers[currentQuestionIndex].answer === key
                            ? 'border-primary bg-primary'
                            : 'border-border'
                        }`}
                      >
                        {userAnswers[currentQuestionIndex].answer === key && (
                          <div className="w-2 h-2 rounded-full bg-primary-foreground" />
                        )}
                      </div>
                      <div>
                        <span className="font-semibold text-foreground uppercase text-sm">
                          {key}.
                        </span>
                        <p className="text-foreground/70">{text}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Review Button */}
              <button
                onClick={handleReviewToggle}
                className={`w-full p-3 rounded-lg border border-border flex items-center justify-center gap-2 transition-colors ${
                  userAnswers[currentQuestionIndex].isReviewed
                    ? 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-900/50'
                    : 'bg-background hover:bg-secondary'
                }`}
              >
                <Flag
                  className={`w-4 h-4 ${
                    userAnswers[currentQuestionIndex].isReviewed
                      ? 'fill-yellow-600 text-yellow-600 dark:fill-yellow-400 dark:text-yellow-400'
                      : 'text-foreground/70'
                  }`}
                />
                <span className="text-sm font-medium">
                  {userAnswers[currentQuestionIndex].isReviewed ? 'Marked for Review' : 'Mark for Review'}
                </span>
              </button>
            </motion.div>

            {/* Navigation Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                variant="outline"
                className="flex-1"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              {currentQuestionIndex === MOCK_QUESTIONS.length - 1 ? (
                <Button
                  onClick={handleSubmitExam}
                  disabled={isSubmitting}
                  className="flex-1 bg-accent hover:bg-accent/90"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit Exam'
                  )}
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>

          {/* Question Navigator Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24 bg-background rounded-lg border border-border p-4 space-y-4"
            >
              <h3 className="font-semibold text-foreground text-sm">Questions</h3>

              <div className="grid grid-cols-5 lg:grid-cols-5 gap-2">
                {MOCK_QUESTIONS.map((q, idx) => {
                  const answer = userAnswers[idx];
                  let bgColor = 'bg-secondary hover:bg-secondary/80';
                  if (answer.isReviewed) bgColor = 'bg-yellow-100 dark:bg-yellow-900/30';
                  if (answer.answer !== null && !answer.isReviewed) bgColor = 'bg-accent/30';
                  if (idx === currentQuestionIndex) bgColor = 'bg-primary text-primary-foreground';

                  return (
                    <button
                      key={q.id}
                      onClick={() => handleJumpToQuestion(idx)}
                      className={`w-full aspect-square rounded-lg ${bgColor} font-semibold text-sm transition-colors flex items-center justify-center`}
                    >
                      {q.number}
                    </button>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="space-y-2 pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-secondary" />
                  <span className="text-xs text-foreground/70">Not visited</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-accent/30" />
                  <span className="text-xs text-foreground/70">Answered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-yellow-100 dark:bg-yellow-900/30" />
                  <span className="text-xs text-foreground/70">Reviewed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-primary" />
                  <span className="text-xs text-foreground/70">Current</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
