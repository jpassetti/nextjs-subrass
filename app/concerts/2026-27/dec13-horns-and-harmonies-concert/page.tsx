import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import Breadcrumbs from "../../../../components/breadcrumbs";
import Button from "../../../../components/button";
import DetailLabel from "../../../../components/detail-label";
import EventTools from "../../../../components/event-tools";
import Layout from "../../../../components/layout";
import Section from "../../../../components/section";
import showcase from "../../../../components/concert.module.scss";
import { concertPath } from "../../../../lib/horns-and-harmonies-event";
import { ensembleReference, SITE_URL } from "../../../../lib/site-identity";
import PhotoGallery from "./photo-gallery";
import PerformerRoster from "./performer-roster";
import styles from "../../america250/america250.module.scss";

const title = "Horns and Harmonies";
const searchTitle = "Horns and Harmonies 2026 at Hendricks Chapel";
const description = "Hear the Syracuse University Brass Ensemble and two guest choruses in a free holiday concert at Hendricks Chapel on Dec. 13, 2026, at 7 p.m.";
const url = new URL(concertPath, SITE_URL).href;
const start = "2026-12-13T19:00:00-05:00";
const doors = "2026-12-13T18:30:00-05:00";
const end = "2026-12-13T20:30:00-05:00";
const admission = "Free and open to the public. No tickets or advance registration required.";
const venue = "Hendricks Chapel, 121 Crouse Drive, Syracuse, NY";
const venuePath = "/concerts/venues/hendricks-chapel";
const program = "/horns-and-harmonies-2026/2026-horns-and-harmonies--program--web.pdf";
const photoRoot = "/horns-and-harmonies-2025";
const hero = photoRoot + "/HH_DSC0513.webp";
const eventImages = ["16x9", "4x3", "1x1"].map(ratio =>
 new URL(`/horns-and-harmonies-2026/seo/horns-and-harmonies-${ratio}.webp`, SITE_URL).href
);
const socialImage = {
 url: eventImages[0],
 width: 1920,
 height: 1080,
 alt: "Performers and audience beneath the illuminated dome at the 2025 Horns and Harmonies concert",
};
const breadcrumbs = [
 { label: "Home", href: "/" },
 { label: "Concerts", href: "/concerts" },
 { label: title },
];
const galleryPhotos = [
 ["HH_DSC0229.webp", "Spirit of Syracuse performs during the 2025 Horns and Harmonies concert."],
 ["HH_DSC0311.webp", "Harmonic Collective Chorus performs during the 2025 Horns and Harmonies concert."],
 ["HH_DSC0385.webp", "Louise Prince performs a solo during the 2025 Horns and Harmonies concert."],
 ["HH_DSC0413.webp", "The combined choruses perform in front of the brass ensemble"],
 ["HH_DSC0421.webp", "French horn and tuba players of the Syracuse University Brass Ensemble"],
 ["HH_DSC0471.webp", "Spirit of Syracuse"],
 ["HH_DSC0504.webp", "An audience member holds a lit candle during the concert"],
 ["HH_DSC0506.webp", "Hendricks Chapel lights up during the Horns and Harmonies concert."],
 ["HH_DSC0551.webp", "Hendricks Chapel’s dome glows red during the Horns and Harmonies concert, as seen from the center aisle."],
] as const;

export const metadata: Metadata = {
 title: { absolute: searchTitle },
 description,
 alternates: { canonical: url },
 robots: { index: true, follow: true, googleBot: { "max-image-preview": "large" } },
 openGraph: {
  type: "website",
  locale: "en_US",
  siteName: ensembleReference.name,
  title: searchTitle,
  description,
  url,
  images: [socialImage],
 },
 twitter: { card: "summary_large_image", title: searchTitle, description, images: [socialImage] },
};

type Song = [title: string, credit?: string];
type ProgramEntry = [heading: string, detail: string | Song[], sectionCredit?: string];

const runningOrder: ProgramEntry[] = [
 ["Opening music", [
  ["Proclamation of Christmas", "Stephen Bulla"],
  ["Adeste Fideles", "Traditional, arr. Sir David Willcocks · Jon Bergman, organ"],
 ]],
 ["Words of welcome", "Rev. Dr. Corey MacPherson, dean of Hendricks Chapel"],
 ["Spirit of Syracuse Chorus", [
  ["The Man with the Bag", "Hal Stanley, Irving Taylor, and Dudley Brooks, arr. Marge Bailey"],
  ["Count Your Blessings", "Irving Berlin, arr. Julie Gaulke"],
  ["Warm and Fuzzy", "David E. Malloy and Don Cook, arr. Peter Benson"],
 ]],
 ["Syracuse University Brass Ensemble", [
  ["Snowfall over Lincoln Center Plaza", "Ricardo Mollá"],
  ["Selections from Bernstein’s Mass", "Leonard Bernstein, arr. Craig R. Elwood"],
  ["Gaudete", "Traditional, arr. Alan Fernie"],
 ]],
 ["Holiday reading", "Small Kindnesses by Danusha Laméris"],
 ["Harmonic Collective Chorus", [
  ["O Holy Night", "Adolphe Adam, Placide Cappeau, and John Sullivan Dwight, arr. Burt Szabo"],
  ["The Christmas Song", "Mel Tormé and Robert Wells, arr. Joe Liles"],
 ]],
 ["Christmas sing-along", [["Deck the Halls"], ["The First Noel"], ["In the Bleak Midwinter"], ["Joy to the World"]], "Medley by Andrew Wainwright"],
 ["Holiday reading", "Carol by Ishion Hutchinson"],
 ["Syracuse University Brass Ensemble", [
  ["Winter Night: Sleigh Ride", "Frederick Delius, arr. Duncan Wilson · Louise Prince, trumpet soloist"],
  ["The Second Star to the Right", "Sammy Cahn and Sammy Fain, arr. Christopher Bond · Jon Rossi, trombone soloist"],
  ["How the Grinch Stole Christmas", "Arr. Jerry Brubaker and James T. Spencer · Bruce Paulsen as the Grinch"],
 ]],
 ["Holiday reading", "The Bat by Jane Kinyon"],
 ["Spirit of Syracuse Chorus", [
  ["Mary, Did You Know?", "Mark Lowry and Buddy Greene, arr. Jan Meyer"],
  ["I Want a Hippopotamus for Christmas", "John Rox, arr. Kay Bromert"],
  ["Let There Be Peace on Earth", "Sy Miller and Jill Jackson, arr. Sylvia Alsbury"],
 ]],
 ["Finale with the combined ensembles", [
  ["Christmas Festival", "Leroy Anderson, arr. James Wood"],
  ["Silent Night", "Franz Xaver Gruber and Joseph Mohr"],
 ]],
];

const broadcasts = [
 ["2026-12-19", "Saturday, Dec. 19", [
  ["WCNY Radio", "5 p.m. · The Concert Hall"],
  ["WAER Radio", "8–9 p.m."],
 ]],
 ["2026-12-20", "Sunday, Dec. 20", [["WCNY PBS Television", "5:30 p.m."]]],
 ["2026-12-23", "Wednesday, Dec. 23", [["WCNY PBS Television", "10 p.m."]]],
 ["2026-12-27", "Sunday, Dec. 27", [["WAER Radio", "6–7 a.m."]]],
] as const;

const broadcastStations = {
 "WCNY Radio": {
  logo: "wcny-pbs-logo.jpg",
  href: "https://www.wcny.org/radio/",
 },
 "WCNY PBS Television": {
  logo: "wcny-pbs-logo.jpg",
  href: "https://www.wcny.org/television/",
 },
 "WAER Radio": {
  logo: "waer-logo-npr.jpg",
  href: "https://www.waer.org/",
 },
};

export default function HornsAndHarmoniesPage() {
 const event = {
  "@context": "https://schema.org",
  "@type": "MusicEvent",
  "@id": `${url}#event`,
  name: title,
  description,
  url,
  startDate: start,
  endDate: end,
  doorTime: doors,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  isAccessibleForFree: true,
  offers: {
   "@type": "Offer",
   url,
   price: "0",
   priceCurrency: "USD",
   availability: "https://schema.org/InStock",
  },
  image: eventImages,
  location: {
   "@type": "Place",
   name: "Hendricks Chapel",
   url: new URL(venuePath, SITE_URL).href,
   address: { "@type": "PostalAddress", streetAddress: "121 Crouse Drive", addressLocality: "Syracuse", addressRegion: "NY", postalCode: "13244", addressCountry: "US" },
  },
  organizer: ensembleReference,
  performer: [
   ensembleReference,
   { "@type": "MusicGroup", name: "Spirit of Syracuse Chorus", url: "https://spiritofsyracuse.com/" },
   { "@type": "MusicGroup", name: "Harmonic Collective Chorus", url: "https://www.harmonic-collective.com/" },
  ],
 };
 const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: breadcrumbs.map(({ label, href }, index) => ({
   "@type": "ListItem",
   position: index + 1,
   name: label,
   item: href ? new URL(href, SITE_URL).href : url,
  })),
 };

 return (
  <Layout>
   <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(event) }} />
   <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
   <Section>
    <article>
     <header className={showcase.concertPage} style={{ marginBlockEnd: "2rem" }}>
      <div className={showcase.hero}>
       <div className={showcase.heroVisual}>
        <Breadcrumbs theme="dark" overlay gutter="page" items={breadcrumbs} />
        <Image src={hero} alt={socialImage.alt} fill sizes="100vw" className={showcase.heroImage} preload />
        <div className={showcase.heroShade} aria-hidden="true" />
       </div>
       <div className={showcase.heroContent}>
        <Image
         src="/horns-and-harmonies-2026/branding/syracuse-university--logo.svg"
         alt="Syracuse University"
         width={198}
         height={83}
         style={{ maxWidth: "100%", height: "auto", marginBottom: "1.25rem" }}
         unoptimized
        />
        <h1 style={{ maxWidth: "100%" }}>
         <Image
          src="/horns-and-harmonies-2026/branding/horns-and-harmonies--wordmark.svg"
          alt={title}
          width={510}
          height={138}
          style={{ display: "block", maxWidth: "100%", height: "auto" }}
          unoptimized
         />
        </h1>
        <p style={{ maxWidth: "48ch", textWrap: "pretty" }}>
         The Syracuse University Brass Ensemble is joined by Spirit of Syracuse Chorus and Harmonic Collective Chorus for an evening of holiday music and audience sing-alongs.
        </p>
        <div className={styles.heroActions} style={{ justifyContent: "center", marginTop: "1rem" }}>
         <Button href="#details" variant="primary">Plan your visit</Button>
         <Button href={program} style={{ borderColor: "white" }}>Concert Program (PDF)</Button>
        </div>
       </div>
       <dl className={`${showcase.heroDetails} ${showcase.heroDetailsFlush}`}>
        <div><DetailLabel>Date</DetailLabel><dd><time dateTime="2026-12-13">Sunday, Dec. 13, 2026</time></dd></div>
        <div>
         <DetailLabel>Time</DetailLabel>
         <dd>Doors <time dateTime={doors}>6:30 p.m.</time><br />Concert <time dateTime={start}>7 p.m.</time></dd>
        </div>
        <div><DetailLabel>Location</DetailLabel><dd><Link href={venuePath}>Hendricks Chapel</Link></dd></div>
       </dl>
      </div>
     </header>
     <div className={styles.page}>

     <nav className={styles.quickNav} aria-label="On this page">
      <a href="#details">Concert details</a>
      <a href="#program">Running order</a>
      <a href="#performers">Performers</a>
      <a href="#broadcasts">Broadcast schedule</a>
      <a href="#photos">2025 photos</a>
     </nav>

     <section className={styles.scheduleSection} id="details" aria-labelledby="details-heading">
      <div className={styles.scheduleHeader}>
       <div>
        <p className={styles.sectionLabel}>Sunday, Dec. 13, 2026</p>
        <h2 id="details-heading">Concert details</h2>
       </div>
       <p><strong><Link href={venuePath}>Hendricks Chapel</Link></strong><br />121 Crouse Drive<br />Syracuse, NY 13244</p>
      </div>
      <div className={styles.primarySchedule}>
       <article className={styles.primaryEvent}>
        <h3>Doors open at <time dateTime={doors}>6:30 p.m.</time></h3>
        <p>Before the concert, Harmonic Collective Chorus sings carols in the vestibule and outdoors. Inside the chapel, Jon Bergman plays holiday piano selections.</p>
       </article>
       <article className={styles.primaryEvent}>
        <h3>Concert from <time dateTime={start}>7 p.m.</time> to <time dateTime={end}>8:30 p.m.</time></h3>
        <p>WCNY Classic FM host Bruce Paulsen emcees, with Jon Bergman on piano and organ.</p>
       </article>
      </div>
      <EventTools title={title} start={start} end={end} location={venue} url={url} admission={admission} />
     </section>

     <section className={styles.section} id="program" aria-labelledby="program-heading">
      <h2 className={styles.sectionHeading} id="program-heading">Concert program</h2>
      <p className={styles.programIntro} style={{ textWrap: "pretty" }}>
       The full program includes program notes, performer biographies, and lyrics for the audience&nbsp;sing-alongs.
      </p>
      <a className={styles.button} href={program}>Read the full program (PDF)</a>
      <ol className={styles.scheduleTimeline}>
       {runningOrder.map(([heading, detail, sectionCredit], index) => (
        <li key={`${index}-${heading}`}>
         <article style={{ gridTemplateColumns: "2ch minmax(0, 1fr)", columnGap: "1.5rem" }}>
          <strong>{index + 1}</strong>
          <div>
           <h3>{heading}</h3>
           {sectionCredit && <p><small>{sectionCredit}</small></p>}
           {typeof detail === "string" ? <p>{detail}</p> : (
            <ul role="list" style={{ display: "grid", gap: ".5rem" }}>
             {detail.map(([song, credit]) => (
              <li key={song}>
               <strong>{song}</strong>
               {credit && <small style={{ display: "block" }}>{credit}</small>}
              </li>
             ))}
            </ul>
           )}
          </div>
         </article>
        </li>
       ))}
      </ol>
     </section>

     <section className={styles.section} id="performers" aria-labelledby="performers-heading">
      <h2 className={styles.sectionHeading} id="performers-heading">Performers</h2>
      <PerformerRoster />
     </section>

     <section className={styles.section} id="broadcasts" aria-labelledby="broadcast-heading">
      <h2 className={styles.sectionHeading} id="broadcast-heading">Broadcast schedule</h2>
      <p>All times are Eastern.</p>
      <div className={styles.scheduleTimeline}>
       {broadcasts.map(([date, dateLabel, airings]) => (
        <article key={date} aria-labelledby={`broadcast-${date}`}>
         <time id={`broadcast-${date}`} dateTime={date}>{dateLabel}</time>
         <ul role="list" style={{ display: "grid", gap: ".75rem" }}>
          {airings.map(([station, details]) => {
           const { logo, href } = broadcastStations[station];
           return (
            <li key={station} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) clamp(4.5rem, 22%, 7rem)", alignItems: "center", gap: "1rem" }}>
             <div>
              <h3>{station}</h3>
              <p>{details}</p>
             </div>
             <a href={href} aria-label={`Visit ${station}`}>
              <Image src={`/horns-and-harmonies-2026/branding/${logo}`} width={500} height={146} alt="" sizes="112px" style={{ display: "block", width: "100%", height: "auto" }} />
             </a>
            </li>
           );
          })}
         </ul>
        </article>
       ))}
      </div>
     </section>

     <section className={styles.section} id="photos" aria-labelledby="photos-heading">
      <h2 className={styles.sectionHeading} id="photos-heading">Scenes from the 2025 concert</h2>
      <PhotoGallery photos={galleryPhotos.map(([filename, alt]) => ({ src: `${photoRoot}/gallery/${filename}`, alt }))} />
     </section>
     </div>
    </article>
   </Section>
  </Layout>
 );
}
