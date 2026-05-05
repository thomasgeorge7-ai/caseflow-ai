import { NextResponse } from 'next/server';
import { query, execute, escapeSql } from '@/lib/db';
import { generateId } from '@/lib/utils';
import { analyzeSituation, generateCaseBreakdown } from '@/lib/llm';
import { User } from '@/types';

interface CaseRow {
  id: string;
  user_id: string;
  title: string;
  description: string;
  category: string;
  status: string;
  breakdown?: string;
  [key: string]: unknown;
}

export async function POST(request: Request) {
  try {
    const userId = 'user-1';
    const { message, caseId } = await request.json();
    
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }
    
    // Get user info and check limits
    const user = query<User>(`SELECT * FROM app_users WHERE id = '${userId}'`)[0];
    const caseCount = query<{ count: number }>(`SELECT COUNT(*) as count FROM app_cases WHERE user_id = '${userId}'`)[0].count;
    
    let currentCaseId = caseId;
    let isNewCase = false;
    
    // If no caseId, we are creating a new case
    if (!currentCaseId) {
      // Check limits for free tier
      if (user.tier === 'free' && caseCount >= 3) {
        return NextResponse.json({ 
          error: 'Case limit reached', 
          message: 'You have reached the limit of 3 cases for the free tier. Please upgrade to Pro for unlimited cases.' 
        }, { status: 403 });
      }
      
      isNewCase = true;
      currentCaseId = generateId();
      const { title, category } = await analyzeSituation(message);
      
      execute(`INSERT INTO app_cases (id, user_id, title, description, category) VALUES ('${currentCaseId}', '${userId}', '${escapeSql(title)}', '${escapeSql(message)}', '${escapeSql(category)}')`);
    }
    
    // Save user message
    const userMsgId = generateId();
    execute(`INSERT INTO app_messages (id, case_id, role, content) VALUES ('${userMsgId}', '${currentCaseId}', 'user', '${escapeSql(message)}')`);
    
    // Generate assistant response
    let assistantMessage = '';
    let breakdown = null;
    
    if (isNewCase) {
      breakdown = await generateCaseBreakdown(message);
      assistantMessage = breakdown.summary;
      
      // Update case with breakdown
      execute(`UPDATE app_cases SET breakdown = '${escapeSql(JSON.stringify(breakdown))}' WHERE id = '${currentCaseId}'`);
    } else {
      assistantMessage = "I've received your update. I'm analyzing how this affects your case strategy. In the meantime, you can check the 'Documents' tab for any relevant templates.";
    }
    
    // Save assistant message
    const assistantMsgId = generateId();
    execute(`INSERT INTO app_messages (id, case_id, role, content) VALUES ('${assistantMsgId}', '${currentCaseId}', 'assistant', '${escapeSql(assistantMessage)}')`);
    
    const messages = query(`SELECT * FROM app_messages WHERE case_id = '${currentCaseId}' ORDER BY created_at ASC`);
    const caseRows = query<CaseRow>(`SELECT * FROM app_cases WHERE id = '${currentCaseId}'`);
    const caseData = caseRows[0];
    
    if (!caseData) {
      throw new Error('Case not found after creation');
    }
    
    const caseResponse = {
      id: caseData.id,
      user_id: caseData.user_id,
      title: caseData.title,
      description: caseData.description,
      category: caseData.category,
      status: caseData.status,
      breakdown: caseData.breakdown ? JSON.parse(caseData.breakdown) : null,
    };
    
    return NextResponse.json({
      caseId: currentCaseId,
      messages,
      case: caseResponse
    });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Failed to process chat message' }, { status: 500 });
  }
}
