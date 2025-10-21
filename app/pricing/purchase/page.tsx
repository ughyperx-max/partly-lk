import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function PurchasePage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="container">
      <h1>Buy Token</h1>
      {!session?.user ? (
        <p>Please sign in to purchase a token.</p>
      ) : (
        <form action="/api/credits/buy" method="post">
          <p>You are about to add <strong>1 token</strong> to your account for <strong>LKR 500</strong> (demo).</p>
          <button type="submit">Confirm Purchase</button>
          <style jsx>{`button { padding:10px 14px; border-radius:10px; background:#0f172a; color:white; font-weight:700; }`}</style>
        </form>
      )}
    </div>
  );
}
