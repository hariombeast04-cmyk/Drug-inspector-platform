/**
 * Mock data for development and testing
 * Replace with actual API calls when backend is ready
 */

export const MOCK_EXAMS = [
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

export const MOCK_QUESTIONS = [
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

export const MOCK_RANKINGS = [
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
