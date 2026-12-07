import { NextResponse } from "next/server";
import { z } from "zod";
import { siteConfig } from "@/lib/config";
import { getPrisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";

const NewsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(160),
});

export async function POST(request: Request) {
  if (!siteConfig.newsletterConfigured) {
    return NextResponse.json(
      { error: "Newsletter service is not configured on this deployment." },
      { status: 503 }
    );
  }

  const ipHash = hashIp(getClientIp(request.headers));
  const rate = checkRateLimit(`newsletter:${ipHash}`, 5, 1000 * 60 * 15);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = NewsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid email address." },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();

  try {
    const resendRes = await fetch(
      `https://api.resend.com/audiences/${process.env.RESEND_AUDIENCE_ID}/contacts`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, unsubscribed: false }),
      }
    );

    if (!resendRes.ok) {
      return NextResponse.json(
        { error: "Subscription provider rejected the request." },
        { status: 502 }
      );
    }

    const prisma = getPrisma();
    if (prisma) {
      await prisma.newsletterSubscriber.upsert({
        where: { email },
        create: { email, confirmed: true },
        update: { confirmed: true },
      });
    }

    return NextResponse.json({ message: "Subscribed! Thank you for joining." }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to complete subscription right now." },
      { status: 500 }
    );
  }
}
