/**
 * Scoring System for Drug Inspector Exam Platform
 * Handles all score calculation, ranking, and analytics
 */

export interface AnswerResponse {
  questionId: string;
  selectedAnswer: string | null;
  correctAnswer: string;
  marksPerQuestion: number;
}

export interface ScoreResult {
  totalScore: number;
  totalMarks: number;
  percentageScore: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unansweredQuestions: number;
  passed: boolean;
  passingPercentage: number;
}

export interface RankingData {
  userId: string;
  userName: string;
  score: number;
  percentile: number;
  rank: number;
  timeTaken: number;
  attemptNumber: number;
}

/**
 * Calculate score from user answers
 */
export function calculateScore(
  answers: AnswerResponse[],
  passingPercentage: number = 60
): ScoreResult {
  let correctCount = 0;
  let incorrectCount = 0;
  let totalMarks = 0;
  let obtainedMarks = 0;

  answers.forEach((answer) => {
    totalMarks += answer.marksPerQuestion;

    if (answer.selectedAnswer === null) {
      // Unanswered - no marks
      incorrectCount++;
    } else if (answer.selectedAnswer === answer.correctAnswer) {
      correctCount++;
      obtainedMarks += answer.marksPerQuestion;
    } else {
      incorrectCount++;
      // Negative marking (optional)
      // obtainedMarks -= answer.marksPerQuestion * 0.25;
    }
  });

  const unansweredCount = answers.filter(a => a.selectedAnswer === null).length;
  const percentageScore = (obtainedMarks / totalMarks) * 100;
  const passed = percentageScore >= passingPercentage;

  return {
    totalScore: obtainedMarks,
    totalMarks,
    percentageScore: Math.round(percentageScore * 100) / 100,
    correctAnswers: correctCount,
    incorrectAnswers: incorrectCount,
    unansweredQuestions: unansweredCount,
    passed,
    passingPercentage,
  };
}

/**
 * Calculate percentile based on scores
 */
export function calculatePercentile(
  userScore: number,
  allScores: number[]
): number {
  if (allScores.length === 0) return 100;

  const scoresAbove = allScores.filter(score => score > userScore).length;
  const percentile = ((allScores.length - scoresAbove) / allScores.length) * 100;

  return Math.round(percentile * 100) / 100;
}

/**
 * Calculate ranking with tiebreaking by time
 */
export function calculateRanking(
  users: Array<{
    userId: string;
    userName: string;
    score: number;
    timeTaken: number; // in seconds
  }>
): RankingData[] {
  // Sort by score (descending), then by time taken (ascending - faster is better)
  const sorted = [...users].sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.timeTaken - b.timeTaken;
  });

  // Calculate percentiles
  const allScores = sorted.map(u => u.score);

  return sorted.map((user, index) => ({
    ...user,
    rank: index + 1,
    percentile: calculatePercentile(user.score, allScores),
    attemptNumber: 1, // Would come from database in real implementation
  }));
}

/**
 * Get score statistics for analytics
 */
export interface ScoreStatistics {
  averageScore: number;
  medianScore: number;
  highestScore: number;
  lowestScore: number;
  passPercentage: number;
  totalAttempts: number;
}

export function getScoreStatistics(scores: number[], passingScore: number = 60): ScoreStatistics {
  if (scores.length === 0) {
    return {
      averageScore: 0,
      medianScore: 0,
      highestScore: 0,
      lowestScore: 0,
      passPercentage: 0,
      totalAttempts: 0,
    };
  }

  const sorted = [...scores].sort((a, b) => a - b);
  const passed = scores.filter(s => s >= passingScore).length;

  return {
    averageScore: Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) / 100,
    medianScore: sorted[Math.floor(sorted.length / 2)],
    highestScore: Math.max(...scores),
    lowestScore: Math.min(...scores),
    passPercentage: Math.round((passed / scores.length) * 100 * 100) / 100,
    totalAttempts: scores.length,
  };
}

/**
 * Generate performance report
 */
export interface PerformanceReport {
  score: number;
  percentile: number;
  rank: number;
  comparison: string;
  recommendation: string;
}

export function generatePerformanceReport(
  userScore: number,
  percentile: number,
  rank: number,
  totalCandidates: number
): PerformanceReport {
  let comparison = '';
  let recommendation = '';

  if (percentile >= 90) {
    comparison = `You're in the top ${100 - percentile}% of candidates`;
    recommendation = 'Excellent performance! Keep maintaining this standard.';
  } else if (percentile >= 75) {
    comparison = `You're in the top 25% of candidates`;
    recommendation = 'Good performance! Focus on weak areas to improve further.';
  } else if (percentile >= 50) {
    comparison = `You're in the top 50% of candidates`;
    recommendation = 'Average performance. Dedicate more time to challenging topics.';
  } else {
    comparison = `You're below the average`;
    recommendation = 'Significant improvement needed. Revise concepts and practice more.';
  }

  return {
    score: userScore,
    percentile,
    rank,
    comparison,
    recommendation,
  };
}
