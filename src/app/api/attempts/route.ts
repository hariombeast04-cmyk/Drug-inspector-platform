import { supabase } from '@/lib/supabase-client'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()

    // Create exam attempt
    const { data: attempt, error: attemptError } = await supabase
      .from('exam_attempts')
      .insert([
        {
          exam_id: body.exam_id,
          user_id: body.user_id,
          start_time: new Date().toISOString(),
          is_completed: false,
        },
      ])
      .select()

    if (attemptError) throw attemptError

    return NextResponse.json(attempt[0], { status: 201 })
  } catch (error) {
    console.error('Error creating attempt:', error)
    return NextResponse.json(
      { error: 'Failed to create attempt' },
      { status: 500 }
    )
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('user_id')

    if (!userId) {
      return NextResponse.json(
        { error: 'user_id required' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('exam_attempts')
      .select(`
        *,
        exams(title, duration_minutes)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching attempts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch attempts' },
      { status: 500 }
    )
  }
}
