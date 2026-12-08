"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { concertPath, promoEnd } from "../lib/horns-and-harmonies-event";
import Button from "./button";
import Paragraph from "./paragraph";
import styles from "./horns-and-harmonies-promo.module.scss";

function usePromoActive(initiallyActive: boolean) {
 const [active, setActive] = useState(initiallyActive);

 useEffect(() => {
  const update = () => setActive(Date.now() < promoEnd);
  update();
  const interval = window.setInterval(update, 60_000);
  return () => window.clearInterval(interval);
 }, []);

 return active;
}

export function HornsAndHarmoniesBanner({ initiallyActive }: { initiallyActive: boolean }) {
 const pathname = usePathname();
 const active = usePromoActive(initiallyActive);
 if (!active || pathname.replace(/\/+$/, "") === concertPath) return null;

 return (
    <aside className={styles.banner} aria-label="Horns and Harmonies announcement">
     <p><strong>Horns and Harmonies</strong><span>Sunday, Dec. 13 · 7 p.m. · Hendricks Chapel</span></p>
     <Link href={`${concertPath}#details`}>Plan your visit <span aria-hidden="true">→</span></Link>
    </aside>
 );
}

export default function HornsAndHarmoniesPromo({ initiallyActive }: { initiallyActive: boolean }) {
 if (!usePromoActive(initiallyActive)) return null;

 return (
    <section className={styles.promo} aria-labelledby="horns-and-harmonies-promo-title">
     <div className={styles.photo}>
      <Image
       src="/horns-and-harmonies-2025/gallery/HH_DSC0506.webp"
       alt="Performers beneath the blue-lit dome at the 2025 Horns and Harmonies concert"
       fill
       sizes="(min-width: 900px) 45vw, 100vw"
      />
     </div>
     <div className={styles.copy}>
      <h2 id="horns-and-harmonies-promo-title">
       <Image src="/horns-and-harmonies-2026/branding/horns-and-harmonies--wordmark.svg" alt="Horns and Harmonies" width={400} height={109} unoptimized />
      </h2>
      <Paragraph marginBottom={0}>Holiday brass, barbershop harmony, and carols you can sing along to with the Syracuse University Brass Ensemble, Spirit of Syracuse Chorus, and Harmonic Collective Chorus.</Paragraph>
      <Paragraph marginBottom={0}><strong>Sunday, Dec. 13 at Hendricks Chapel</strong><br />Doors open at 6:30 p.m. · Concert at 7 p.m.</Paragraph>
      <Button href={concertPath} variant="primary">Explore the concert</Button>
     </div>
    </section>
 );
}
