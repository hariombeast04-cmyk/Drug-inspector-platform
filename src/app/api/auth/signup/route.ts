import { supabase } from '@/lib/supabase-client'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { email, password, fullName, city, state } = body

    // Sign up user with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    })

    if (authError) throw authError

    // Create user profile in users table
    if (authData.user) {
      const { error: profileError } = await supabase
        .from('users')
        .insert([
          {
            id: authData.user.id,
            email,
            full_name: fullName,
            city,
            state,
          },
        ])

      if (profileError) throw profileError
    }

    return NextResponse.json(
      {
        success: true,
        user: authData.user,
        message: 'Sign up successful',
      },
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Error signing up:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to sign up' },
      { status: 500 }
    )
  }
}
