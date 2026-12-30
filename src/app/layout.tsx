import type { Metadata } from "next";
import { Inter, Outfit, JetBrains_Mono, Playfair_Display, Yuji_Boku } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { prisma } from "@/lib/prisma";
import AnimeAtmosphere from "@/components/AnimeAtmosphere";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const karthikBrush = localFont({
  src: "./fonts/karthik-brush.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-brush",
  display: "swap",
});

const yujiBoku = Yuji_Boku({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-yuji-boku",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await prisma.profile.findUnique({ where: { id: 1 } }).catch(() => null);
  const owner = profile?.name && profile.name !== "name" ? profile.name : "Karthik";
  return {
    title: `${owner} — Portfolio & Research`,
    description:
      profile?.subtitle && profile.subtitle !== "about u"
        ? profile.subtitle.split("\n")[0]
        : "Developer, Researcher & Innovator. Explore projects, experiments, and academic publications.",
    icons: {
      icon: "/icon.svg",
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = await prisma.profile.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });

  const customStyles = {
    ...(profile.themeBgColor && {
      "--bg-dark": profile.themeBgColor.includes("gradient") ? "#090b12" : profile.themeBgColor,
      "--bg-main": profile.themeBgColor,
    }),
    ...(profile.themePrimaryColor && { "--primary-color": profile.themePrimaryColor }),
    ...(profile.themeSecondaryColor && { "--secondary-color": profile.themeSecondaryColor }),
    ...(profile.themeAccentColor && { "--accent-color": profile.themeAccentColor }),
    "--profile-size": `${profile.profileSize || 250}px`,
    "--glow-spread": `${profile.glowSpread || 30}px`,
    "--glow-opacity": `${profile.glowOpacity ?? 0.3}`,
    "--ambient-size": `${profile.ambientGlowSize || 400}px`,
    "--ambient-opacity": `${profile.ambientGlowOpacity ?? 0.15}`,
    ...(profile.ambientGlowColor && { "--ambient-color": profile.ambientGlowColor }),
    "--ring-padding": `${profile.ringPadding ?? 5}px`,
    "--photo-contrast": `${profile.photoContrast ?? 1.0}`,
    "--bg-media-opacity": `${profile.bgMediaOpacity ?? 0.6}`,
    "--bg-overlay-opacity": `${profile.bgOverlayOpacity ?? 1.0}`,
    ...(profile.heroPrimaryBtnBg && { "--hero-primary-bg": profile.heroPrimaryBtnBg }),
    ...(profile.heroPrimaryBtnHover && { "--hero-primary-hover": profile.heroPrimaryBtnHover }),
    ...(profile.heroPrimaryBtnText && { "--hero-primary-text": profile.heroPrimaryBtnText }),

    ...(profile.heroSecondaryBtnBg && { "--hero-secondary-bg": profile.heroSecondaryBtnBg }),
    ...(profile.heroSecondaryBtnHover && { "--hero-secondary-hover": profile.heroSecondaryBtnHover }),
    ...(profile.heroSecondaryBtnText && { "--hero-secondary-text": profile.heroSecondaryBtnText }),

    ...(profile.filterBtnBg && { "--filter-btn-bg": profile.filterBtnBg }),
    ...(profile.filterBtnText && { "--filter-btn-text": profile.filterBtnText }),
    ...(profile.filterBtnHoverBg && { "--filter-btn-hover-bg": profile.filterBtnHoverBg }),
    ...(profile.filterBtnHoverText && { "--filter-btn-hover-text": profile.filterBtnHoverText }),

    ...(profile.socialIconBg && { "--social-bg": profile.socialIconBg }),
    ...(profile.socialIconColor && { "--social-color": profile.socialIconColor }),
    ...(profile.socialIconHoverBg && { "--social-hover-bg": profile.socialIconHoverBg }),
    ...(profile.socialIconHoverColor && { "--social-hover-color": profile.socialIconHoverColor }),
  } as React.CSSProperties;

  const isVideoBg = profile.bgImageUrl?.match(/\.(mp4|webm|ogg)$/i);

  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} ${karthikBrush.variable} ${yujiBoku.variable} ${jetbrainsMono.variable} ${playfair.variable}`}>
      <body style={customStyles}>
        {profile.bgImageUrl ? (
          <div className="bg-media-container">
            {isVideoBg ? (
              <video
                src={profile.bgImageUrl}
                autoPlay
                loop
                muted
                playsInline
                className="bg-media"
              />
            ) : (
              <img
                src={profile.bgImageUrl}
                alt="Background"
                className="bg-media"
              />
            )}
            <div className="bg-overlay" />
          </div>
        ) : (
          <div className="bg-media-container">
            <div className="bg-grid-pattern absolute inset-0" />
          </div>
        )}

        <AnimeAtmosphere />
        <div className="content-wrapper">{children}</div>
      </body>
    </html>
  );
}
