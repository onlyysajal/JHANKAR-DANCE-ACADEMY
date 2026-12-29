import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { checkRateLimit } from '@/lib/rateLimit';
import { saveEnquiry } from '@/lib/enquiryStore';

const MAX_BODY_BYTES = 16 * 1024; // 16 KB hard limit

function sanitizeText(input: string): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim();
}

const enquirySchema = z.object({
  fullName: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .min(2, 'Please enter your full name (at least 2 characters).')
        .max(100, 'Name must be under 100 characters.')
    ),
  phone: z
    .string()
    .transform(sanitizeText)
    .pipe(
      z
        .string()
        .regex(/^[+\d\s()-]{8,18}$/, 'Please enter a valid phone number.')
    ),
  interestedClass: z.enum(['Dance', 'Zumba', 'Gymnastics'], {
    message: 'Please select Dance, Zumba, or Gymnastics.',
  }),
  preferredTiming: z
    .string()
    .transform(sanitizeText)
    .pipe(z.string().min(2, 'Please choose a preferred batch timing.').max(80)),
  message: z
    .string()
    .optional()
    .default('')
    .transform(sanitizeText)
    .pipe(z.string().max(1000, 'Message must be under 1000 characters.')),
  website: z.string().max(200).optional().default(''),
});

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || 'unknown-client';
}

function isSameOriginAllowed(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  if (!origin) return true; // Non-browser curl/API clients without Origin header
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = (req.headers.get('host') || '').toLowerCase();
    if (requestHost && originHost === requestHost) return true;
    const allowedSite = process.env.NEXT_PUBLIC_SITE_URL
      ? new URL(process.env.NEXT_PUBLIC_SITE_URL).host.toLowerCase()
      : '';
    return Boolean(allowedSite && originHost === allowedSite);
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  try {
    // 1. Origin / CSRF protection
    if (!isSameOriginAllowed(req)) {
      return NextResponse.json(
        { error: 'Cross-origin enquiry request blocked.' },
        { status: 403 }
      );
    }

    // 2. Content-Type check
    const contentType = req.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return NextResponse.json(
        { error: 'Expected JSON request body.' },
        { status: 415 }
      );
    }

    // 3. Body size cap (protect against payload flooding)
    const contentLength = Number(req.headers.get('content-length') || '0');
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: 'Request payload is too large.' },
        { status: 413 }
      );
    }

    // 4. IP Rate limiting (5 requests / 10 minutes)
    const clientIp = getClientIp(req);
    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many enquiry attempts. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfterSeconds) },
        }
      );
    }

    // 5. Read raw text and verify size before JSON.parse
    const rawText = await req.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: 'Request payload is too large.' },
        { status: 413 }
      );
    }

    let rawBody: unknown;
    try {
      rawBody = JSON.parse(rawText);
    } catch {
      return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
    }

    // 6. Strict Zod validation & sanitization
    const parsed = enquirySchema.safeParse(rawBody);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || 'Please review the highlighted fields.',
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // 7. Honeypot anti-spam trap
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json(
        { error: 'Submission rejected by spam protection.' },
        { status: 400 }
      );
    }

    const saved = await saveEnquiry({
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
      interestedClass: parsed.data.interestedClass,
      preferredTiming: parsed.data.preferredTiming,
      message: parsed.data.message || '',
    });

    return NextResponse.json(
      {
        success: true,
        enquiryId: saved.id,
        submittedAt: saved.submittedAt,
        message:
          'Your enquiry has been recorded. Thank you for reaching out to Jhankar Dance Academy, Kanpur.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[POST /api/enquiry] Error:', error);
    return NextResponse.json(
      {
        error:
          'We could not save your enquiry right now. Please try again shortly or message @jhankar_danceacademy on Instagram.',
      },
      { status: 500 }
    );
  }
}
