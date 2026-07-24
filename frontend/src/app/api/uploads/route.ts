import { getBackendUrl } from '@/lib/backend';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const incoming = await request.formData();
    const file = incoming.get('file');

    if (!file || !(file instanceof Blob)) {
      return NextResponse.json({ message: 'فایلی انتخاب نشده' }, { status: 400 });
    }

    // بازسازی FormData برای سازگاری Node/Docker با Nest multer
    const outbound = new FormData();
    const name =
      typeof File !== 'undefined' && file instanceof File && file.name
        ? file.name
        : 'upload.jpg';
    outbound.append('file', file, name);

    const res = await fetch(`${getBackendUrl()}/uploads`, {
      method: 'POST',
      body: outbound,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return NextResponse.json(
        { message: data.message || data.error || 'خطا در آپلود' },
        { status: res.status || 500 },
      );
    }

    const filename = data.filename || String(data.url || '').split('/').pop();
    return NextResponse.json({
      url: `/uploads/${filename}`,
      filename,
    });
  } catch (error) {
    console.error('upload error:', error);
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'خطا در آپلود فایل' },
      { status: 500 },
    );
  }
}
