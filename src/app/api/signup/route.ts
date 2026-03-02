import { NextRequest, NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

// ✅ Vercel-ready storage (persistent): Vercel KV
// Create a KV store in Vercel → Storage → KV. Vercel will inject the env vars.
// This route works on Vercel Edge Runtime.
export const runtime = 'edge';
export const maxDuration = 10;

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const rawEmail = typeof body?.email === 'string' ? body.email : '';
    const source = typeof body?.source === 'string' ? body.source : undefined;

    const email = rawEmail.trim().toLowerCase();

    if (!email || !isValidEmail(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    // Persistent storage in Vercel KV
    // - A set for dedupe
    // - A hash per email for metadata
    const setKey = 'spinah:signups:emails';
    const itemKey = `spinah:signups:${email}`;

    // If KV isn't configured, @vercel/kv will throw. Return a clear message.
    let added = 0;
    try {
      added = await kv.sadd(setKey, email);
    } catch {
      return NextResponse.json(
        {
          error:
            'Signup storage is not configured. In Vercel, create a KV store (Storage → KV) and redeploy so env vars are available.',
        },
        { status: 500 }
      );
    }

    const already = added === 0;
    if (!already) {
      await kv.hset(itemKey, {
        email,
        source: source || 'website',
        createdAt: new Date().toISOString(),
      });
    }

    return NextResponse.json({ ok: true, saved: true, duplicate: already });
  } catch (err: any) {
    console.error('Signup API Error:', err);
    return NextResponse.json(
      { error: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ service: 'Spinah Signup API', status: 'operational' });
}
