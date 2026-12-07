import { NextResponse } from "next/server";
import { z } from "zod";
import { getPrisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp, hashIp } from "@/lib/rate-limit";
import { sanitizeText } from "@/lib/utils";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(80),
  email: z.string().trim().email("Please provide a valid email address.").max(160),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters.").max(120),
  message: z.string().trim().min(10, "Message must be at least 10 characters.").max(3000),
});

export async function POST(request: Request) {
  const ip = getClientIp(request.headers);
  const ipHash = hashIp(ip);
  const rate = checkRateLimit(`contact:${ipHash}`, 5, 1000 * 60 * 10);

  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a few minutes before trying again." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid contact submission." },
      { status: 400 }
    );
  }

  const cleanData = {
    name: sanitizeText(parsed.data.name),
    email: parsed.data.email.toLowerCase(),
    subject: sanitizeText(parsed.data.subject),
    message: sanitizeText(parsed.data.message),
  };

  const prisma = getPrisma();
  if (prisma) {
    try {
      await prisma.contactSubmission.create({
        data: {
          ...cleanData,
          ipHash,
        },
      });
    } catch {
      return NextResponse.json(
        { error: "Unable to record your message right now. Please try emailing us directly." },
        { status: 500 }
      );
    }
  }

  return NextResponse.json(
    {
      message: prisma
        ? "Thank you! Your message has been received and saved for review."
        : "Thank you! Your message passed validation. For direct support, please also email our support address listed on this page.",
    },
    { status: 201 }
  );
}
