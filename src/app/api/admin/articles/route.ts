import { NextResponse } from "next/server";
import { z } from "zod";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/prisma";

const ArticleInputSchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only.").min(3).max(120),
  title: z.string().trim().min(5).max(180),
  excerpt: z.string().trim().min(20).max(400),
  content: z.string().trim().min(100),
  categoryId: z.string().min(1),
  tags: z.array(z.string().trim().min(1).max(40)).max(10).default([]),
  relatedTools: z.array(z.string().trim().min(1)).max(6).default([]),
  authorName: z.string().trim().min(2).max(80).default("DevToolBox Editorial Team"),
  authorRole: z.string().trim().min(2).max(80).default("Senior Software Engineer"),
  readingTimeMin: z.number().int().min(1).max(60).default(6),
  published: z.boolean().default(true),
  featured: z.boolean().default(false),
});

export async function GET() {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }
  const articles = await prisma.article.findMany({
    include: { category: true },
    orderBy: { publishedAt: "desc" },
  });
  return NextResponse.json({ articles });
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

  const parsed = ArticleInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid article payload." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const article = await prisma.article.upsert({
    where: { slug: data.slug },
    create: data,
    update: data,
  });

  return NextResponse.json({ article }, { status: 201 });
}

export async function DELETE(request: Request) {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "Missing slug query parameter." }, { status: 400 });
  }

  await prisma.article.delete({ where: { slug } });
  return NextResponse.json({ ok: true });
}
