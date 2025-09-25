'use client';

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Playfair_Display, Lora, Architects_Daughter } from "next/font/google";

const playfair = Playfair_Display({ weight: ["700"], subsets: ["latin"] });
const lora = Lora({ weight: ["400"], style: ["italic"], subsets: ["latin"] });
const architects = Architects_Daughter({ weight: ["400"], subsets: ["latin"] });

export function Hero() {
  return (
    <section className="relative h-[50vh] sm:h-[100dvh] min-h-[300px] sm:min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://drive.google.com/uc?export=view&id=1D4EuV1lIdQNB6t4e70ph3-y7-9b-jgW4"
        alt="Elarain Luxury Jewelry Collection"
        fill
        className="object-cover object-center"
        priority
        quality={70}
        sizes="100vw"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-black/40" />
      {/* Bottom Gradient Fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-white/90" />

      {/* Content */}
      <article className="relative z-10 container mx-auto px-6 h-full flex items-center">
        <header className="max-w-4xl flex flex-col items-start gap-4">
          {/* Logo removed as requested */}
          {/* Hidden text for accessibility/SEO */}
          <span className="sr-only">accesoires twins</span>

          {/* CTA Button */}
          <Link href="/packs" role="button" className="golden-button">
            <span className="golden-text">View the pack</span>
          </Link>
        </header>
      </article>
    </section>
  );
}
