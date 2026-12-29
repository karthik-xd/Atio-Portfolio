import Link from 'next/link';

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <form
        action="/api/admin/login"
        method="post"
        className="bento-card flex w-full max-w-sm flex-col gap-5 rounded-3xl p-7"
      >
        <Link
          href="/"
          className="font-mono text-xs text-white/65 transition-colors hover:text-white"
        >
          &larr; Back to portfolio
        </Link>

        <div>
          <h1 className="font-display text-2xl font-bold text-white">Admin Studio</h1>
          <p className="mt-1 text-sm text-white/60">
            Sign in to manage portfolio works, academic items, and visual theme.
          </p>
        </div>

        {error === '1' && (
          <p
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
          >
            Incorrect username or password.
          </p>
        )}

        <label className="flex flex-col gap-1.5 text-xs font-medium text-white/80">
          Username
          <input
            name="username"
            autoComplete="username"
            required
            className="rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white focus:border-[var(--primary-color)] focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-1.5 text-xs font-medium text-white/80">
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-sm text-white focus:border-[var(--primary-color)] focus:outline-none"
          />
        </label>

        <button
          type="submit"
          className="glow-on-hover mt-1 cursor-pointer rounded-full py-2.5 text-sm font-bold text-black transition-transform hover:-translate-y-0.5"
          style={{
            background:
              'linear-gradient(120deg, var(--primary-color), var(--secondary-color))',
          }}
        >
          Sign in
        </button>
      </form>
    </main>
  );
}
