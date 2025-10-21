// app/page.tsx
import { prisma } from "@/lib/prisma";
import HomeHero from "@/components/HomeHero";
import CategoryGrid from "@/components/CategoryGrid";
import AdCard, { Ad as UiAd } from "@/components/AdCard";
import type { Ad as PrismaAd } from "@prisma/client";

export default async function HomePage() {
  const ads: PrismaAd[] = await prisma.ad.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
    take: 8,
  });

  const formattedAds: UiAd[] = ads.map((ad) => ({
    id: ad.id,
    title: ad.title,
    make: ad.make,
    model: ad.model,
    year: ad.year,
    description: ad.description,
    priceLKR: ad.priceLKR,
    location: ad.location,
    imageUrls: ad.imageUrls ?? null,
    createdAt: ad.createdAt.toISOString(),
  }));

  return (
    <>
      <HomeHero />
      <div className="container">
        <h2 style={{ marginTop: 8 }}>Shop by Category</h2>
        <CategoryGrid />
        <h2 style={{ marginTop: 24 }}>Featured for You</h2>
        <div className="grid" style={{ marginTop: 8 }}>
          {formattedAds.length > 0 ? (
            formattedAds.map((ad) => <AdCard key={ad.id} ad={ad} />)
          ) : (
            <p>No ads available right now.</p>
          )}
        </div>
      </div>
    </>
  );
}
