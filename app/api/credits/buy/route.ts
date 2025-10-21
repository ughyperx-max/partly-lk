import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(_req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || !(session as any).userId) {
    return NextResponse.redirect(new URL('/auth/signin', process.env.NEXTAUTH_URL || 'http://localhost:3000'));
  }
  const userId = (session as any).userId as string;
  await prisma.user.update({ where: { id: userId }, data: { adCredits: { increment: 1 } } });
  return NextResponse.redirect(new URL('/seller', process.env.NEXTAUTH_URL || 'http://localhost:3000'));
}
