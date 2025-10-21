import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const ads = await prisma.ad.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
    take: 24
  });
  return NextResponse.json(ads);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || !(session as any).userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const userId = (session as any).userId as string;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (user.adCredits < 1) return NextResponse.json({ error: "Not enough tokens. Buy one on /pricing." }, { status: 402 });

  const body = await req.json();
  const { title, make, model, year, priceLKR, location, description, imageUrls } = body;
  if (!title || !make || !model || !year || !priceLKR) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }
  const images = (imageUrls || "")
    .split(",")
    .map((s:string) => s.trim())
    .filter(Boolean);

  const ad = await prisma.$transaction(async (tx) => {
    await tx.user.update({
      where: { id: userId },
      data: { adCredits: { decrement: 1 } }
    });
    return tx.ad.create({
      data: {
        title, make, model, year: Number(year),
        priceLKR: Number(priceLKR),
        location, description,
        imageUrls: images.length ? JSON.stringify(images) : null,
        sellerId: userId,
        expiresAt: new Date(Date.now() + 30*24*60*60*1000)
      }
    });
  });

  return NextResponse.json({ ok: true, ad });
}
