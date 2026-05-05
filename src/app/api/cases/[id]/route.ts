import { NextResponse } from 'next/server';
import { query, execute, escapeSql } from '@/lib/db';
import { Case } from '@/types';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const userId = 'user-1';
    
    const caseData = query<Case>(`SELECT * FROM app_cases WHERE id = '${id}' AND user_id = '${userId}'`)[0];
    
    if (!caseData) {
      return NextResponse.json({ error: 'Case not found' }, { status: 404 });
    }
    
    // Also fetch messages
    const messages = query(`SELECT * FROM app_messages WHERE case_id = '${id}' ORDER BY created_at ASC`);
    
    // Also fetch documents
    const documents = query(`SELECT * FROM app_documents WHERE case_id = '${id}' ORDER BY created_at DESC`);
    
    return NextResponse.json({
      ...caseData,
      breakdown: typeof caseData.breakdown === 'string' && caseData.breakdown ? JSON.parse(caseData.breakdown) : caseData.breakdown,
      messages,
      documents
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch case' }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const userId = 'user-1';
    const body = await request.json();
    const { title, description, status, category, breakdown } = body;
    
    const updateClause = [];
    if (title !== undefined) updateClause.push(`title = '${escapeSql(title)}'`);
    if (description !== undefined) updateClause.push(`description = '${escapeSql(description)}'`);
    if (status !== undefined) updateClause.push(`status = '${escapeSql(status)}'`);
    if (category !== undefined) updateClause.push(`category = '${escapeSql(category)}'`);
    if (breakdown !== undefined) updateClause.push(`breakdown = '${escapeSql(JSON.stringify(breakdown))}'`);
    
    if (updateClause.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }
    
    updateClause.push(`updated_at = CURRENT_TIMESTAMP`);
    
    execute(`UPDATE app_cases SET ${updateClause.join(', ')} WHERE id = '${id}' AND user_id = '${userId}'`);
    
    const updatedCase = query<Case>(`SELECT * FROM app_cases WHERE id = '${id}'`)[0];
    return NextResponse.json(updatedCase);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to update case' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const userId = 'user-1';
    
    execute(`DELETE FROM app_cases WHERE id = '${id}' AND user_id = '${userId}'`);
    // Also delete related messages and documents
    execute(`DELETE FROM app_messages WHERE case_id = '${id}'`);
    execute(`DELETE FROM app_documents WHERE case_id = '${id}'`);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to delete case' }, { status: 500 });
  }
}
