import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

import Breadcrumbs from "../../components/breadcrumbs";
import Button from "../../components/button";
import Layout from "../../components/layout";
import Paragraph from "../../components/paragraph";
import { concertPath } from "../../lib/horns-and-harmonies-event";
import { ensembleReference, SITE_URL, WEBSITE_ID } from "../../lib/site-identity";
import { ensembleImage16x9 } from "../../lib/site-images";
import styles from "./faq.module.scss";

const title = "Syracuse University Brass Ensemble FAQ";
const description = "Find answers about Syracuse University Brass Ensemble concerts, admission, parking and accessibility at Hendricks Chapel, and how to contact or join the ensemble.";
const url = `${SITE_URL}/faq`;
const image = {
 url: ensembleImage16x9,
 width: 1920,
 height: 1080,
 alt: "Members of the Syracuse University Brass Ensemble",
};
const chapel = "/concerts/venues/hendricks-chapel";
const email = "subrass@syr.edu";

export const metadata: Metadata = {
 title: { absolute: title },
 description,
 alternates: { canonical: url },
 openGraph: { type: "website", locale: "en_US", siteName: ensembleReference.name, title, description, url, images: [image] },
 twitter: { card: "summary_large_image", title, description, images: [image] },
};

const groups = [
 {
  id: "attending",
  title: "Attending a concert",
  questions: [
   {
    id: "concert-schedule",
    question: "Where can I find upcoming Syracuse University Brass Ensemble concerts?",
    answer: "The concert calendar lists upcoming Syracuse University Brass Ensemble performances in Syracuse and across Central New York. Open an event to find its date, start time, and venue.",
    link: { href: "/concerts", label: "See upcoming concerts" },
   },
   {
    id: "admission",
    question: "Do I need tickets for a Syracuse University Brass Ensemble concert?",
    answer: "Check the listing for the concert you want to attend. Admission and registration details are event-specific. Horns and Harmonies at Hendricks Chapel is free and open to the public, with no tickets or advance registration required.",
    link: { href: `${concertPath}#details`, label: "See Horns and Harmonies admission details" },
   },
   {
    id: "hendricks-chapel",
    question: "Where is Hendricks Chapel, and where can I park?",
    answer: "Hendricks Chapel is at 121 Crouse Drive, Syracuse, NY 13244, on the Syracuse University Quad. Check your concert listing before leaving for any event-specific parking or drop-off instructions.",
    link: { href: chapel, label: "See Hendricks Chapel directions and parking" },
   },
   {
    id: "accessibility",
    question: "How do I request accessibility accommodations for a concert?",
    answer: "Email subrass@syr.edu before the event and include the concert date and the accommodation you need. For events at Hendricks Chapel, the venue guide also explains accessible entrances, elevators, and seating.",
    link: { href: chapel, label: "Read the Hendricks Chapel venue guide" },
   },
  ],
 },
 {
  id: "programs-and-broadcasts",
  title: "Programs and broadcasts",
  questions: [
   {
    id: "horns-and-harmonies",
    question: "What is Horns and Harmonies?",
    answer: "Horns and Harmonies is an annual holiday concert at Hendricks Chapel that pairs the Syracuse University Brass Ensemble with the Spirit of Syracuse Chorus. The 2026 concert also features Harmonic Collective Chorus, holiday readings, and audience sing-alongs.",
    link: { href: concertPath, label: "Explore Horns and Harmonies" },
   },
   {
    id: "concert-programs",
    question: "Where can I find concert programs and performer rosters?",
    answer: "Look on the individual concert page for published programs and performer information. The 2026 Horns and Harmonies page has a running order, composer and arranger credits, a downloadable program, and rosters for all three ensembles.",
    link: { href: `${concertPath}#program`, label: "Read the Horns and Harmonies program" },
   },
   {
    id: "broadcasts",
    question: "Can I listen to or watch Horns and Harmonies from home?",
    answer: "The 2026 Horns and Harmonies broadcast schedule lists airings on WCNY PBS Television, WCNY Radio, and WAER Radio. The concert page gives the date and Eastern airtime for each broadcast and links to the stations.",
    link: { href: `${concertPath}#broadcasts`, label: "See TV and radio airings" },
   },
  ],
 },
 {
  id: "about-the-ensemble",
  title: "About the ensemble",
  questions: [
   {
    id: "who-we-are",
    question: "What is the Syracuse University Brass Ensemble?",
    answer: "The Syracuse University Brass Ensemble is a professional-level brass and percussion group and a Syracuse University Ensemble-in-Residence. Its musicians include university faculty, staff, and students, as well as musicians from the wider Central New York community.",
    link: { href: "/about", label: "Learn about the ensemble" },
   },
   {
    id: "joining",
    question: "How can I ask about playing with the ensemble?",
    answer: "Email subrass@syr.edu with your instrument and a brief description of your playing experience to ask about current opportunities.",
    link: { href: `mailto:${email}`, label: "Email the ensemble about playing" },
   },
   {
    id: "contact",
    question: "How can I contact the ensemble about a performance or collaboration?",
    answer: "Email subrass@syr.edu or call 315-443-3436. If you’re asking about a performance or collaboration, include the proposed date, location, and type of event.",
    link: { href: "/contact", label: "See contact information" },
   },
  ],
 },
];

const schema = {
 "@context": "https://schema.org",
 "@graph": [
  {
   "@type": "WebPage",
   "@id": `${url}#webpage`,
   url,
   name: title,
   description,
   inLanguage: "en-US",
   isPartOf: { "@id": WEBSITE_ID },
   about: ensembleReference,
   breadcrumb: { "@id": `${url}#breadcrumb` },
  },
  {
   "@type": "BreadcrumbList",
   "@id": `${url}#breadcrumb`,
   itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "FAQ", item: url },
   ],
  },
 ],
};

export default function FAQPage() {
 return (
  <Layout>
   <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
   <article className={styles.page}>
    <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
    <header className={styles.hero}>
     <div className={styles.intro}>
      <h1>{title}</h1>
      <Paragraph marginBottom={0}>Find a concert, plan your visit, or get in touch with the ensemble.</Paragraph>
     </div>
     <Image src={image.url} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 950px) 40vw, 100vw" className={styles.image} />
    </header>
    <nav className={styles.topics} aria-label="FAQ topics">
     {groups.map(group => <Link key={group.id} href={`#${group.id}`}>{group.title}</Link>)}
    </nav>
    {groups.map(group => (
     <section key={group.id} id={group.id} className={styles.group} aria-labelledby={`${group.id}-heading`}>
      <h2 id={`${group.id}-heading`}>{group.title}</h2>
      {group.questions.map(({ id, question, answer, link }) => (
       <div className={styles.answer} key={id} id={id}>
        <h3>{question}</h3>
        <Paragraph marginBottom={0}>{answer}</Paragraph>
        <Link href={link.href}>{link.label} <span aria-hidden="true">→</span></Link>
       </div>
      ))}
     </section>
    ))}
    <aside className={styles.contact} aria-labelledby="faq-contact">
     <h2 id="faq-contact">Still have a question?</h2>
     <Button href="/contact">Contact the ensemble</Button>
    </aside>
   </article>
  </Layout>
 );
}
