import { NextResponse } from 'next/server';
import { query, execute, escapeSql } from '@/lib/db';
import { User } from '@/types';

export async function GET() {
  try {
    const userId = 'user-1';
    const user = query<User>(`SELECT * FROM app_users WHERE id = '${userId}'`)[0];
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }
    
    // Count cases to show limits
    const caseCount = query<{ count: number }>(`SELECT COUNT(*) as count FROM app_cases WHERE user_id = '${userId}'`)[0].count;
    
    return NextResponse.json({
      ...user,
      stats: {
        caseCount
      }
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch user' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const userId = 'user-1';
    const body = await request.json();
    const { tier } = body;
    
    if (tier && !['free', 'pro'].includes(tier)) {
      return NextResponse.json({ error: 'Invalid tier' }, { status: 400 });
    }
    
    execute(`UPDATE app_users SET tier = '${escapeSql(tier)}', updated_at = CURRENT_TIMESTAMP WHERE id = '${userId}'`);
    
    const updatedUser = query<User>(`SELECT * FROM app_users WHERE id = '${userId}'`)[0];
    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to update user' }, { status: 500 });
  }
}
