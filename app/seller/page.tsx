import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function SellerPortal() {
  const session = await getServerSession(authOptions);
  if (!session?.user || !(session as any).userId) {
    return (
      <div className="container">
        <h1>Seller Portal</h1>
        <p>Please <Link href="/auth/signin">sign in</Link> to view your ads.</p>
      </div>
    );
  }
  const userId = (session as any).userId as string;
  const user = await prisma.user.findUnique({ where: { id: userId }, include: { ads: true } });

  return (
    <div className="container">
      <h1>Seller Portal</h1>
      <p><strong>Ad Credits:</strong> {user?.adCredits ?? 0} &nbsp; <Link href="/pricing">Buy token</Link></p>
      <p><Link href="/post-ad">Post a new ad</Link></p>
      <h2>Your Ads</h2>
      <ul>
        {user?.ads.map(a => (
          <li key={a.id}>
            {a.title} — LKR {a.priceLKR.toLocaleString()} — {a.isActive ? "Active" : "Inactive"} — Expires: {a.expiresAt?.toDateString() || "-"}
          </li>
        ))}
        {user?.ads.length === 0 && <li>No ads yet.</li>}
      </ul>
    </div>
  );
}
