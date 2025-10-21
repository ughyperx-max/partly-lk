import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="container">
      <h1>Tokens & Pricing</h1>
      <p>To post an ad, you need <strong>1 token</strong>. Each token costs <strong>LKR 500</strong> and your ad will run for <strong>30 days</strong>.</p>
      <p>This is a demo purchase — it simply adds 1 token to your account.</p>
      <p><Link href="/pricing/purchase">Buy 1 token for LKR 500</Link></p>
    </div>
  );
}
