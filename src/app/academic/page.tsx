import { prisma } from '@/lib/prisma';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AcademicClient from '@/components/AcademicClient';

export const dynamic = 'force-dynamic';

export default async function AcademicProfile() {
  const [academicItems, profile] = await Promise.all([
    prisma.academicItem.findMany({
      orderBy: { createdAt: 'desc' },
    }),
    prisma.profile.findUnique({ where: { id: 1 } }).catch(() => null),
  ]);

  const brandName =
    profile?.name && profile.name !== 'name' ? profile.name : 'Karthik';

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar brandName={brandName} />
      <main className="flex-1">
        <AcademicClient items={academicItems} />
      </main>
      <Footer brandName={brandName} />
    </div>
  );
}
