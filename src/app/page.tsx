import { prisma } from '@/lib/prisma';
import Navbar from '@/components/Navbar';
import HeroBento from '@/components/HeroBento';
import SkillsStack from '@/components/SkillsStack';
import AskPortfolio from '@/components/AskPortfolio';
import TimelineSection from '@/components/TimelineSection';
import Footer from '@/components/Footer';
import PortfolioClient from './PortfolioClient';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [items, profile, academicItems] = await Promise.all([
    prisma.item.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.profile.upsert({
      where: { id: 1 },
      update: {},
      create: { id: 1 },
    }),
    prisma.academicItem.findMany({ orderBy: { createdAt: 'desc' } }),
  ]);

  const brandName =
    profile.name && profile.name !== 'name' ? profile.name : 'Karthikeyan MP';

  const photoCount = items.reduce((acc, item) => {
    if (!item.mediaUrl) return acc;
    const urls = item.mediaUrl.split(/[\s,]+/).filter(Boolean);
    return acc + urls.filter((u) => !/\.(mp4|webm|ogg|pdf)$/i.test(u)).length;
  }, 0);

  const categoriesCount = new Set(items.map((i) => i.category)).size;

  const searchDocs = [
    ...items.map((item) => ({
      id: `item-${item.id}`,
      title: item.title,
      category: item.category,
      text: item.description,
      link: item.externalLink,
    })),
    ...academicItems.map((ac) => ({
      id: `acad-${ac.id}`,
      title: ac.title,
      category: ac.type,
      text: `${ac.institution} (${ac.date}). ${ac.description}`,
      link: ac.link,
    })),
  ];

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
            totalAcademic: academicItems.length,
            categoriesCount,
          }}
        />
        <PortfolioClient initialItems={items} />
        <SkillsStack />
        <AskPortfolio docs={searchDocs} />
        <TimelineSection academicItems={academicItems} />
      </main>
      <Footer
        brandName={brandName}
        email={profile.email}
        githubUrl={profile.githubUrl}
      />
    </div>
  );
}
