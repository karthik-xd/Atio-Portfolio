import { prisma } from '@/lib/prisma';
import Navbar from '@/components/Navbar';
import HeroBento from '@/components/HeroBento';
import Footer from '@/components/Footer';
import PortfolioClient from './PortfolioClient';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [items, profile, academicCount] = await Promise.all([
    prisma.item.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.profile.upsert({
      where: { id: 1 },
      update: {},
      create: { id: 1 },
    }),
    prisma.academicItem.count(),
  ]);

  const brandName =
    profile.name && profile.name !== 'name' ? profile.name : 'Karthik';

  const photoCount = items.reduce((acc, item) => {
    if (!item.mediaUrl) return acc;
    const urls = item.mediaUrl.split(/[\s,]+/).filter(Boolean);
    return acc + urls.filter((u) => !/\.(mp4|webm|ogg|pdf)$/i.test(u)).length;
  }, 0);

  const categoriesCount = new Set(items.map((i) => i.category)).size;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar brandName={brandName} />
      <main className="flex-1">
        <HeroBento
          profile={{
            name: profile.name,
            subtitle: profile.subtitle,
            photoUrl: profile.photoUrl,
            linkedinUrl: profile.linkedinUrl,
            githubUrl: profile.githubUrl,
            twitterUrl: profile.twitterUrl,
            email: profile.email,
            phoneNumber: profile.phoneNumber,
            resumeUrl: profile.resumeUrl,
            greetingColor: profile.greetingColor,
          }}
          stats={{
            totalItems: items.length,
            totalPhotos: photoCount,
            totalAcademic: academicCount,
            categoriesCount,
          }}
        />
        <PortfolioClient initialItems={items} />
      </main>
      <Footer brandName={brandName} />
    </div>
  );
}
