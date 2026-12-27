import { NextResponse } from "next/server";
import { z } from "zod";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { getPrisma } from "@/lib/prisma";

const CategorySchema = z.object({
  slug: z.string().trim().regex(/^[a-z0-9-]+$/).min(2).max(80),
  name: z.string().trim().min(2).max(80),
  description: z.string().trim().max(300).optional(),
});

export async function GET() {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "DATABASE_URL is not configured." }, { status: 503 });
  }
  const categories = await prisma.articleCategory.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json({ categories });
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

  const parsed = CategorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid category payload." },
      { status: 400 }
    );
  }

  const category = await prisma.articleCategory.upsert({
    where: { slug: parsed.data.slug },
    create: parsed.data,
    update: parsed.data,
  });

  return NextResponse.json({ category }, { status: 201 });
}
