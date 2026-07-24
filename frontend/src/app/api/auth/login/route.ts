import { NextResponse } from 'next/server';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      return NextResponse.json({ success: true, message: 'ورود موفقیت‌آمیز بود' });
    }

    return NextResponse.json(
      { success: false, message: 'نام کاربری یا رمز عبور اشتباه است' },
      { status: 401 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: 'خطا در پردازش درخواست' },
      { status: 500 }
    );
  }
}
