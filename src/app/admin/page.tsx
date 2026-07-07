'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { BookOpen, Plus, Edit2, Trash2, Eye, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Exam {
  id: string;
  title: string;
  totalQuestions: number;
  duration: number;
  passingScore: number;
  isPublished: boolean;
  totalAttempts: number;
  averageScore: number;
  createdAt: string;
}

const MOCK_EXAMS: Exam[] = [
  {
    id: '1',
    title: 'Drug Inspector Full Test - Series 1',
    totalQuestions: 100,
    duration: 120,
    passingScore: 60,
    isPublished: true,
    totalAttempts: 1245,
    averageScore: 72.5,
    createdAt: '2026-06-15'
  },
  {
    id: '2',
    title: 'Pharmacology & Drug Analysis',
    totalQuestions: 75,
    duration: 90,
    passingScore: 50,
    isPublished: true,
    totalAttempts: 892,
    averageScore: 68.3,
    createdAt: '2026-06-20'
  },
  {
    id: '3',
    title: 'Drug Legislation & Regulations',
    totalQuestions: 50,
    duration: 60,
    passingScore: 40,
    isPublished: false,
    totalAttempts: 0,
    averageScore: 0,
    createdAt: '2026-07-01'
  },
];

export default function AdminPage() {
  const [exams, setExams] = useState<Exam[]>(MOCK_EXAMS);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingExam, setEditingExam] = useState<string | null>(null);

  const handleDeleteExam = (id: string) => {
    if (confirm('Are you sure you want to delete this exam?')) {
      setExams(exams.filter(e => e.id !== id));
    }
  };

  const handleTogglePublish = (id: string) => {
    setExams(exams.map(e =>
      e.id === id ? { ...e, isPublished: !e.isPublished } : e
    ));
  };

  const totalUsers = exams.reduce((sum, e) => sum + e.totalAttempts, 0);
  const publishedExams = exams.filter(e => e.isPublished).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">Drug Inspector 26 - Admin</span>
          </Link>
          <Link href="/exams" className="text-foreground/70 hover:text-foreground transition-colors text-sm">
            Exit Admin
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12"
        >
          <div>
            <h1 className="font-display font-bold text-4xl text-foreground mb-2">
              Exam Management
            </h1>
            <p className="text-foreground/70">
              Create, edit, and manage all exam tests
            </p>
          </div>
          <Button
            onClick={() => setShowCreateModal(true)}
            className="bg-primary hover:bg-primary/90 w-full sm:w-auto"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create New Test
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
        >
          <div className="bg-background rounded-lg border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">Total Exams</p>
                <p className="text-3xl font-bold text-foreground mt-1">{exams.length}</p>
              </div>
              <BookOpen className="w-12 h-12 text-primary/20" />
            </div>
          </div>

          <div className="bg-background rounded-lg border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">Published</p>
                <p className="text-3xl font-bold text-accent mt-1">{publishedExams}</p>
              </div>
              <Eye className="w-12 h-12 text-accent/20" />
            </div>
          </div>

          <div className="bg-background rounded-lg border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">Total Attempts</p>
                <p className="text-3xl font-bold text-foreground mt-1">{totalUsers}</p>
              </div>
              <BarChart3 className="w-12 h-12 text-primary/20" />
            </div>
          </div>

          <div className="bg-background rounded-lg border border-border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-foreground/70 text-sm">Avg Score</p>
                <p className="text-3xl font-bold text-foreground mt-1">
                  {(exams.reduce((sum, e) => sum + e.averageScore, 0) / exams.length).toFixed(1)}%
                </p>
              </div>
              <BarChart3 className="w-12 h-12 text-accent/20" />
            </div>
          </div>
        </motion.div>

        {/* Exams Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-background rounded-lg border border-border overflow-hidden"
        >
          <div className="grid grid-cols-12 gap-4 p-4 bg-secondary border-b border-border font-semibold text-foreground/70 text-sm sticky top-16 z-40">
            <div className="col-span-3">Test Name</div>
            <div className="col-span-1">Questions</div>
            <div className="col-span-1">Duration</div>
            <div className="col-span-1">Pass %</div>
            <div className="col-span-1">Attempts</div>
            <div className="col-span-1">Avg Score</div>
            <div className="col-span-1">Status</div>
            <div className="col-span-2">Actions</div>
          </div>

          <div className="divide-y divide-border">
            {exams.map((exam, idx) => (
              <motion.div
                key={exam.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-secondary/50 transition-colors"
              >
                <div className="col-span-3">
                  <p className="font-semibold text-foreground text-sm">{exam.title}</p>
                  <p className="text-xs text-foreground/70">Created {exam.createdAt}</p>
                </div>

                <div className="col-span-1 text-foreground">{exam.totalQuestions}</div>
                <div className="col-span-1 text-foreground">{exam.duration}m</div>
                <div className="col-span-1 text-foreground">{exam.passingScore}%</div>
                <div className="col-span-1 text-foreground">{exam.totalAttempts}</div>
                <div className="col-span-1 text-foreground font-semibold">{exam.averageScore.toFixed(1)}%</div>

                <div className="col-span-1">
                  <button
                    onClick={() => handleTogglePublish(exam.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                      exam.isPublished
                        ? 'bg-accent/20 text-accent'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {exam.isPublished ? 'Published' : 'Draft'}
                  </button>
                </div>

                <div className="col-span-2 flex items-center gap-2">
                  <button
                    onClick={() => setEditingExam(exam.id)}
                    className="p-2 hover:bg-secondary rounded-lg transition-colors text-foreground/70 hover:text-foreground"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteExam(exam.id)}
                    className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-foreground/70 hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Create Modal */}
      {showCreateModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
          onClick={() => setShowCreateModal(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-background rounded-lg border border-border p-8 max-w-md w-full"
            onClick={e => e.stopPropagation()}
          >
            <h2 className="font-display font-bold text-2xl text-foreground mb-6">Create New Test</h2>

            <form className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Test Title</label>
                <input
                  type="text"
                  placeholder="e.g., Full Mock Test Series 1"
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:border-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Total Questions</label>
                  <input
                    type="number"
                    placeholder="100"
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground block mb-2">Duration (mins)</label>
                  <input
                    type="number"
                    placeholder="120"
                    className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-foreground block mb-2">Passing Score (%)</label>
                <input
                  type="number"
                  placeholder="60"
                  className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90"
                  onClick={() => setShowCreateModal(false)}
                >
                  Create Test
                </Button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
