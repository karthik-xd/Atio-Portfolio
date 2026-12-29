import Link from 'next/link';

export default function Footer({ brandName }: { brandName: string }) {
  return (
    <footer className="mx-auto mt-20 w-full max-w-6xl px-4 pb-10 sm:px-6">
      <div className="bento-card flex flex-col items-center justify-between gap-4 rounded-2xl px-6 py-5 text-sm text-white/60 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: 'var(--primary-color)' }}
          />
          <span className="font-mono text-xs text-white/75">
            {brandName} &middot; Built with Next.js &amp; Prisma
          </span>
        </div>

        <div className="flex items-center gap-5 font-mono text-xs">
          <Link href="/" className="transition-colors hover:text-white">
            Showcase
          </Link>
          <Link href="/academic" className="transition-colors hover:text-white">
            Academic
          </Link>
          <Link href="/admin" className="transition-colors hover:text-white">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
