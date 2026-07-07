import { supabase } from '@/lib/supabase-client'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const examId = searchParams.get('exam_id')
    const limit = parseInt(searchParams.get('limit') || '100')

    if (!examId) {
      return NextResponse.json(
        { error: 'exam_id required' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('rankings')
      .select(`
        *,
        users(full_name, city, state, email)
      `)
      .eq('exam_id', examId)
      .order('rank', { ascending: true })
      .limit(limit)

    if (error) throw error

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching rankings:', error)
    return NextResponse.json(
      { error: 'Failed to fetch rankings' },
      { status: 500 }
    )
  }
}
