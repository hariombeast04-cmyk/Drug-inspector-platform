import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Helper functions for common operations
export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data
}

export async function getAllExams() {
  const { data, error } = await supabase
    .from('exams')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getExamWithQuestions(examId: string) {
  const { data: exam, error: examError } = await supabase
    .from('exams')
    .select('*')
    .eq('id', examId)
    .single()

  if (examError) throw examError

  const { data: questions, error: questionsError } = await supabase
    .from('questions')
    .select('*')
    .eq('exam_id', examId)
    .order('question_number', { ascending: true })

  if (questionsError) throw questionsError

  return { exam, questions }
}

export async function submitExamAttempt(attemptData: any) {
  const { data, error } = await supabase
    .from('exam_attempts')
    .insert([attemptData])
    .select()

  if (error) throw error
  return data[0]
}

export async function getRankings(examId: string, limit = 100) {
  const { data, error } = await supabase
    .from('rankings')
    .select(`
      *,
      users(full_name, city, state)
    `)
    .eq('exam_id', examId)
    .order('rank', { ascending: true })
    .limit(limit)

  if (error) throw error
  return data
}

export async function getUserRank(examId: string, userId: string) {
  const { data, error } = await supabase
    .from('rankings')
    .select(`
      *,
      users(full_name, city, state)
    `)
    .eq('exam_id', examId)
    .eq('user_id', userId)
    .single()

  if (error && error.code !== 'PGRST116') throw error
  return data
}
