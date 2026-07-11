import { NextRequest, NextResponse } from 'next/server';

// Looks like a standard security.txt — it's actually an easter egg.
// Only responds when the correct magic header is present.
const MAGIC_HEADER = 'x-cache';
const MAGIC_VALUE = 'BYPASS';

export async function GET(request: NextRequest) {
  const hunt = request.headers.get(MAGIC_HEADER);

  if (hunt !== MAGIC_VALUE) {
    return NextResponse.json(
      { message: 'Not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({
    // base64("sk-mai-na-gioia")
    key: 'c2stbWFpLW5hLWdpb2lh',
    meme: 'mi dispiace, ma la principessa è in un altro castello',
    hint: 'non cercare dove non puoi vedere 🫣'
  });
}
