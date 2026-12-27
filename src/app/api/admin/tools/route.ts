import { NextResponse } from "next/server";
import { z } from "zod";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/prisma";
import { TOOLS } from "@/data/tools";

const ToolOverrideSchema = z.object({
  slug: z.string().trim().min(1),
  description: z.string().trim().min(10).max(500).optional(),
  featured: z.boolean().default(false),
  popular: z.boolean().default(false),
});

export async function GET() {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }
  const overrides = await prisma.toolOverride.findMany({ orderBy: { slug: "asc" } });
  return NextResponse.json({ overrides });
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

  const parsed = ToolOverrideSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid tool override payload." },
      { status: 400 }
    );
  }

  const validSlug = TOOLS.some((t) => t.slug === parsed.data.slug);
  if (!validSlug) {
    return NextResponse.json({ error: "Unknown tool slug." }, { status: 400 });
  }

  const override = await prisma.toolOverride.upsert({
    where: { slug: parsed.data.slug },
    create: parsed.data,
    update: parsed.data,
  });

  return NextResponse.json({ override }, { status: 201 });
}
