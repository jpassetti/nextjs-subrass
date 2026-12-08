"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Button from "../../../../components/button";
import styles from "./photo-gallery.module.scss";

type Photo = { src: string; alt: string };

export default function PhotoGallery({ photos }: { photos: Photo[] }) {
 const dialog = useRef<HTMLDialogElement>(null);
 const [activeIndex, setActiveIndex] = useState<number | null>(null);
 const activePhoto = activeIndex === null ? null : photos[activeIndex];

 function move(step: number) {
  setActiveIndex(index => index === null ? null : (index + step + photos.length) % photos.length);
 }

 return (
  <>
   <div className={styles.grid}>
    {photos.map(({ src, alt }, index) => (
     <a key={src} href={src} aria-label={`View larger photo: ${alt}`} onClick={event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
      event.preventDefault();
      setActiveIndex(index);
      dialog.current.showModal();
     }}>
      <Image src={src} alt={alt} width={1920} height={1280} sizes="(min-width: 1000px) 33vw, (min-width: 610px) 50vw, 100vw" className={styles.thumbnail} />
     </a>
    ))}
   </div>
   <dialog
    ref={dialog}
    className={styles.lightbox}
    aria-label="2025 Horns and Harmonies photo gallery"
    onClose={() => setActiveIndex(null)}
    onKeyDown={event => {
     if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
     }
    }}
   >
    <div className={styles.toolbar}>
     <Button onClick={() => dialog.current?.close()}>Close</Button>
    </div>
    {activePhoto && (
     <figure>
      <Image src={activePhoto.src} alt={activePhoto.alt} width={1920} height={1280} sizes="(min-width: 1100px) 1024px, 90vw" className={styles.largePhoto} loading="eager" />
      <figcaption aria-live="polite">Photo {(activeIndex ?? 0) + 1} of {photos.length}. {activePhoto.alt}</figcaption>
     </figure>
    )}
    <div className={styles.navigation}>
     <Button onClick={() => move(-1)}>Previous</Button>
     <Button onClick={() => move(1)}>Next</Button>
    </div>
   </dialog>
  </>
 );
}
