import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/marketers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'خطا در ایجاد بازاریاب');
    }
    
    const data = await res.json();
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('خطا:', error);
    return NextResponse.json({ error: error instanceof Error ? error.message : 'خطا در ایجاد بازاریاب' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const backendUrl = getBackendUrl();
    const res = await fetch(`${getBackendUrl()}/marketers`);
    
    if (!res.ok) throw new Error('خطا در دریافت لیست بازاریابان');
    
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('خطا:', error);
    return NextResponse.json({ error: 'خطا در دریافت لیست بازاریابان' }, { status: 500 });
  }
}
