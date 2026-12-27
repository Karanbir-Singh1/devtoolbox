import { NextResponse } from "next/server";
import { z } from "zod";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/prisma";

const AnnouncementSchema = z.object({
  message: z.string().trim().min(5).max(240),
  linkLabel: z.string().trim().max(40).optional(),
  linkHref: z.string().trim().max(200).optional(),
  active: z.boolean().default(true),
});

export async function GET() {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }
  const announcements = await prisma.siteAnnouncement.findMany({
    orderBy: { updatedAt: "desc" },
  });
  return NextResponse.json({ announcements });
}

export async function POST(request: Request) {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = AnnouncementSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid announcement payload." },
      { status: 400 }
    );
  }

  const announcement = await prisma.siteAnnouncement.create({
    data: {
      message: parsed.data.message,
      linkLabel: parsed.data.linkLabel || null,
      linkHref: parsed.data.linkHref || null,
      active: parsed.data.active,
    },
  });

  return NextResponse.json({ announcement }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  const body = (await request.json().catch(() => ({}))) as { id?: string; active?: boolean };
  if (!body.id || typeof body.active !== "boolean") {
    return NextResponse.json({ error: "id and active boolean are required." }, { status: 400 });
  }

  const updated = await prisma.siteAnnouncement.update({
    where: { id: body.id },
    data: { active: body.active },
  });

  return NextResponse.json({ announcement: updated });
}
