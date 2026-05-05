import { NextResponse } from 'next/server';
import { query, execute, escapeSql } from '@/lib/db';
import { generateId } from '@/lib/utils';
import { Case } from '@/types';

export async function GET() {
  try {
    // For now, we use a hardcoded user-id until we have auth
    const userId = 'user-1';
    const cases = query<Case>(`SELECT * FROM app_cases WHERE user_id = '${userId}' ORDER BY created_at DESC`);
    
    // Parse JSON strings back to objects if needed
    const parsedCases = cases.map(c => ({
      ...c,
      breakdown: typeof c.breakdown === 'string' ? JSON.parse(c.breakdown) : c.breakdown
    }));
    
    return NextResponse.json(parsedCases);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch cases' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const userId = 'user-1';
    const body = await request.json();
    const { title, description, category } = body;
    
    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }
    
    const id = generateId();
    const escapedTitle = escapeSql(title);
    const escapedDescription = escapeSql(description || '');
    const escapedCategory = escapeSql(category || 'other');
    
    execute(`INSERT INTO app_cases (id, user_id, title, description, category) VALUES ('${id}', '${userId}', '${escapedTitle}', '${escapedDescription}', '${escapedCategory}')`);
    
    const newCase = query<Case>(`SELECT * FROM app_cases WHERE id = '${id}'`)[0];
    return NextResponse.json(newCase);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to create case' }, { status: 500 });
  }
}
