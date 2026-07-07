import { supabase } from '@/lib/supabase-client'
import { NextResponse } from 'next/server'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: attemptId } = await params
    const body = await request.json()

    // Get all questions for scoring
    const { data: attempt, error: attemptError } = await supabase
      .from('exam_attempts')
      .select(`
        *,
        exams(passing_score)
      `)
      .eq('id', attemptId)
      .single()

    if (attemptError) throw attemptError

    // Calculate scores
    let correctCount = 0
    let incorrectCount = 0
    let totalMarks = 0

    const { data: questions } = await supabase
      .from('questions')
      .select('*')
      .eq('exam_id', attempt.exam_id)

    // Process user responses
    for (const response of body.responses) {
      const question = questions?.find((q: any) => q.id === response.question_id)
      if (!question) continue

      totalMarks += question.marks

      if (response.selected_answer === question.correct_answer) {
        correctCount += question.marks
      } else if (response.selected_answer) {
        incorrectCount += 1
      }

      // Store user response
      await supabase
        .from('user_responses')
        .insert([
          {
            attempt_id: attemptId,
            question_id: response.question_id,
            selected_answer: response.selected_answer,
            is_correct: response.selected_answer === question.correct_answer,
            time_spent_seconds: response.time_spent_seconds,
          },
        ])
    }

    const percentageScore = totalMarks > 0 ? (correctCount / totalMarks) * 100 : 0
    const unanswered = (questions?.length || 0) - (correctCount + incorrectCount)

    // Update attempt with scores
    const { data: updatedAttempt, error: updateError } = await supabase
      .from('exam_attempts')
      .update({
        end_time: new Date().toISOString(),
        total_score: Math.round(percentageScore),
        correct_answers: correctCount,
        incorrect_answers: incorrectCount,
        unanswered: unanswered,
        time_taken_seconds: body.time_taken_seconds,
        is_completed: true,
      })
      .eq('id', attemptId)
      .select()

    if (updateError) throw updateError

    // Calculate and update rankings
    const { data: allAttempts } = await supabase
      .from('exam_attempts')
      .select('user_id, total_score, time_taken_seconds')
      .eq('exam_id', attempt.exam_id)
      .eq('is_completed', true)

    const sortedAttempts = (allAttempts || [])
      .sort((a: any, b: any) => {
        if (b.total_score !== a.total_score) {
          return b.total_score - a.total_score
        }
        return (a.time_taken_seconds || 0) - (b.time_taken_seconds || 0)
      })

    // Update rankings for all users
    for (let i = 0; i < sortedAttempts.length; i++) {
      const att = sortedAttempts[i]
      const percentile = ((sortedAttempts.length - i - 1) / sortedAttempts.length) * 100

      await supabase
        .from('rankings')
        .upsert([
          {
            exam_id: attempt.exam_id,
            user_id: att.user_id,
            rank: i + 1,
            score: att.total_score,
            percentile: Math.round(percentile * 100) / 100,
            time_taken_seconds: att.time_taken_seconds,
            best_score: att.total_score,
          },
        ])
    }

    return NextResponse.json({
      success: true,
      score: Math.round(percentageScore),
      correct: correctCount,
      incorrect: incorrectCount,
      unanswered: unanswered,
    })
  } catch (error) {
    console.error('Error submitting attempt:', error)
    return NextResponse.json(
      { error: 'Failed to submit attempt' },
      { status: 500 }
    )
  }
}
