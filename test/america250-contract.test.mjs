import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { toIsoLastModified } from "../lib/sitemap-date.mjs";

const root = process.cwd();
const source = (file) => readFileSync(path.join(root, file), "utf8");

test("sitemap normalizes CMS timestamps to valid ISO 8601 dates", () => {
 assert.equal(toIsoLastModified("2026-10-12T20:52:13"), "2026-10-12T20:52:13.000Z");
 assert.equal(toIsoLastModified("2026-10-12T20:52:13Z"), "2026-10-12T20:52:13.000Z");
 assert.equal(toIsoLastModified("not-a-date"), undefined);
 assert.equal(toIsoLastModified(undefined), undefined);
});

test("America 250 public routes and artwork exist", () => {
 for (const file of [
  "app/concerts/america250/page.tsx",
  "app/concerts/america250/promotions/page.tsx",
  "app/concerts/america250/master-class/page.tsx",
  "app/concerts/america250/master-class/rsvp/page.tsx",
  "app/concerts/america250/master-class/resources/page.tsx",
  "public/america250/america250--left.jpg",
  "public/america250/america250--featured-image.jpg",
 ]) assert.equal(existsSync(path.join(root, file)), true, `${file} should exist`);
});

test("America 250 leaves the homepage slider but remains in the concerts archive", () => {
 const home = source("app/page.tsx");
 const concerts = source("app/concerts/page.tsx");
 const utilities = source("lib/utilities.js");

 assert.match(utilities, /export function isAmerica250Concert/);
 assert.match(home, /if \(isAmerica250Concert\(node\)\) return false/);
 assert.match(concerts, /concertsData\?\.reduce/);
 assert.doesNotMatch(concerts, /!isAmerica250Concert\(node\)/);
});

test("America 250 promotions page publishes downloadable and shareable assets", () => {
 const landing = source("app/concerts/america250/page.tsx");
 const promotions = source("app/concerts/america250/promotions/page.tsx");
 const shareActions = source("app/concerts/america250/promotions/share-actions.tsx");
 assert.match(landing, /href="\/concerts\/america250\/promotions">Share the event/);
 for (const asset of [
  "america250-facebook-1224x792px.jpg",
  "america250--8x11.pdf",
  "america250--11x17.pdf",
  "america250--8x11--preview.jpg",
  "america250--11x17--preview.jpg",
  "america250-press-release.docx",
  "america250-fb-1200x630px.jpg",
 ]) assert.match(promotions, new RegExp(asset.replaceAll(".", "\\.")));
 assert.match(promotions, /length: 7/);
 assert.match(promotions, /\$\{number\}-ig-america250\.jpg/);
 assert.match(promotions, /INSTAGRAM_ASSET_VERSION = "20261012-3"/);
 assert.match(source("next.config.js"), /search: '\?v=20261012-3'/);
 assert.match(promotions, /america250-promotions-kit\.zip/);
 assert.match(promotions, /america250-instagram-carousel\.zip/);
 assert.match(shareActions, /navigator\.share/);
 assert.match(shareActions, /navigator\.clipboard\.writeText/);
 assert.match(shareActions, /facebook\.com\/sharer/);
 assert.match(shareActions, /linkedin\.com\/sharing/);
});

test("site metadata publishes the official Syracuse University favicon set", () => {
 const layout = source("app/layout.tsx");
 for (const favicon of ["favicon.ico", "favicon-16.png", "favicon-32.png", "favicon-96.png", "favicon-144.png", "favicon-192.png", "apple-touch-icon.png"]) {
  assert.match(layout, new RegExp(favicon.replace(".", "\\.")));
 }
});

test("site identity and profile markup use consistent entity references", () => {
 const identity = source("lib/site-identity.ts");
 const layout = source("app/layout.tsx");
 const musician = source("components/musician.tsx");
 const concert = source("components/concert.tsx");
 assert.match(identity, /ENSEMBLE_ID = `\$\{SITE_URL\}\/\#ensemble`/);
 assert.match(layout, /ensembleIdentity/);
 assert.match(layout, /publisher: \{ "@id": ensembleIdentity\["@id"\] \}/);
 assert.match(musician, /"@type": "ProfilePage"/);
 assert.match(musician, /mainEntity: person/);
 assert.doesNotMatch(musician, /ensembleImage1x1/);
 assert.match(concert, /performer: ensembleReference/);
 assert.match(concert, /organizer: ensembleReference/);
});

test("America 250 publishes representative search images in three aspect ratios", () => {
 const page = source("app/concerts/america250/page.tsx");
 for (const image of [
  "public/america250/seo/america250-concert-16x9.webp",
  "public/america250/seo/america250-concert-4x3.webp",
  "public/america250/seo/america250-concert-1x1.webp",
 ]) {
  assert.equal(existsSync(path.join(root, image)), true, `${image} should exist`);
  assert.match(page, new RegExp(path.basename(image).replaceAll(".", "\\.")));
 }
});

test("concert page recognizes event partners", () => {
 const page = source("app/concerts/america250/page.tsx");
 const styles = source("app/concerts/america250/america250.module.scss");
 assert.match(page, /Presented in partnership with/);
 assert.match(page, /presented in partnership with Syracuse University’s/);
 assert.match(page, /href="https:\/\/veterans\.syracuse\.edu\/"/);
 assert.match(page, /href="https:\/\/chapel\.syracuse\.edu\/"/);
 assert.match(page, /syracuse-university-ovma-hendricks-chapel\.svg/);
 assert.match(page, /Office of Veteran and Military Affairs and Hendricks Chapel/);
 assert.match(page, /className=\{styles\.introGrid\}/);
 assert.match(styles, /grid-template-columns:\s*minmax\(0, 2fr\) minmax\(14rem, 1fr\)/);
});

test("concert landing page prioritizes imminent event facts and navigation targets", () => {
 const page = source("app/concerts/america250/page.tsx");
 for (const expected of [
  "Friday, Nov. 13, 2026",
  "Free and open to the public",
  'href="#details"',
  'href="#masterclass"',
  'href="#program"',
  'href="#parking"',
  'id="details"',
  'id="masterclass"',
  'id="program"',
  'id="parking"',
 ]) assert.match(page, new RegExp(expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
 assert.match(page, /<America250DayLabel \/> · Friday, Nov\. 13, 2026/);
 assert.match(page, /Musician masterclass <span className=\{styles\.noWrap\}>4–5 p\.m\.<\/span>/);
 assert.match(page, /Concert <span className=\{styles\.noWrap\}>6:30–8 p\.m\.<\/span>/);
 assert.match(page, /Masterclass participants should arrive around <strong>3:45 p\.m\.<\/strong>/);
 assert.match(page, /Concert guests are encouraged to be seated by <strong>6:20 p\.m\.<\/strong>/);
 assert.match(page, /href="\/concerts\/america250\/program">View digital program<\/Link>/);
 for (const scheduleItem of ["Musician Masterclass", "America 250 Concert", "Masterclass participant arrival", "Syracuse University Brass Ensemble arrival", "Transition and concert setup", "Joint rehearsal", "Dinner break", "Return and final concert preparation", "Everyone seated and ready"]) {
  assert.match(page, new RegExp(scheduleItem));
 }
 assert.match(page, /className=\{styles\.primarySchedule\} aria-label="Main events"/);
 assert.match(page, /For participants and ensemble members/);
 assert.match(page, /Ensemble members who are not participating in the masterclass should arrive around <strong>4:50 p\.m\.<\/strong>/);
 assert.match(page, /Please bring your instrument, music, and your own music stand/);
 assert.match(page, /joint rehearsal with the 10th Mountain Division Band and masterclass participants is scheduled for <strong>5–5:15 p\.m\.<\/strong>/);
 assert.match(page, /The concert is free and open to the public/);
 assert.match(page, /Parking is free/);
});

test("sitewide America 250 announcement expires after the event and skips its landing page", () => {
 const main = source("components/main.tsx");
 const banner = source("components/announcement-banner.tsx");
 const dayLabel = source("components/america250-day-label.tsx");
 assert.match(main, /<AnnouncementBanner \/>/);
 assert.match(banner, /2026-11-14T00:00:00-05:00/);
 assert.match(banner, /normalizedPath === "\/concerts\/america250"/);
 assert.match(banner, /normalizedPath\.startsWith\("\/concerts\/america250\/"\)/);
 assert.match(banner, /Date\.now\(\) < expiration/);
 assert.match(banner, /America 250 at Hendricks Chapel/);
 assert.match(banner, /Masterclass 4 p\.m\./);
 assert.match(banner, /Concert 6:30 p\.m\./);
 assert.match(banner, /<span className=\{styles\.badge\}><America250DayLabel fallback="Upcoming" \/><\/span>/);
 assert.match(banner, /className=\{styles\.noWrap\}>Friday, Nov\. 13/);
 assert.match(banner, /href="\/concerts\/america250"/);
 assert.match(banner, /href="\/concerts\/america250\/parking"/);
 assert.match(dayLabel, /timeZone: EVENT_TIME_ZONE/);
 assert.match(dayLabel, /if \(difference === 0\) return "Today"/);
 assert.match(dayLabel, /if \(difference === 1\) return "Tomorrow"/);
});

test("full-width layout offsets row gutters to prevent mobile horizontal scrolling", () => {
 const containerStyles = source("components/container.module.scss");
 assert.match(containerStyles, /&\.full\s*\{[\s\S]*padding-left: \.5rem;[\s\S]*padding-right: \.5rem;/);
});

test("breadcrumb gutters are explicit for full-bleed showcases", () => {
 const breadcrumbs = source("components/breadcrumbs.tsx");
 const breadcrumbStyles = source("components/breadcrumbs.module.scss");
 const about = source("app/about/page.tsx");
 const concerts = source("app/concerts/page.tsx");
 const concert = source("components/concert.tsx");
 const venue = source("app/concerts/venues/[slug]/page.tsx");
 const rsvp = source("app/concerts/america250/master-class/rsvp/page.tsx");
 assert.match(breadcrumbs, /gutter = "none"/);
 assert.match(breadcrumbs, /gutter\?: "none" \| "page"/);
 assert.match(breadcrumbStyles, /\.pageGutter\s*\{[\s\S]*padding-left: 2rem;[\s\S]*padding-right: 2rem;/);
 for (const showcase of [about, concerts, concert, venue]) assert.match(showcase, /gutter="page"/);
 assert.doesNotMatch(rsvp, /gutter="page"/);
});

test("mobile navigation restores the page layout after route changes", () => {
 const overlay = source("components/overlay.tsx");
 const nav = source("components/nav.tsx");
 const providers = source("app/providers.tsx");
 assert.match(overlay, /<Nav\.Mobile onNavigate=\{closeHandler\}/);
 assert.match(nav, /onClick=\{onNavigate\}/);
 assert.match(providers, /body\.style\.width = "100%"/);
 assert.match(providers, /body\.style\.width = originalWidth/);
});

test("homepage slideshow provides accessible playback and progress controls", () => {
 const showcase = source("components/showcase.tsx");
 const styles = source("components/showcase.module.scss");
 assert.match(showcase, /Play homepage slideshow/);
 assert.match(showcase, /Pause homepage slideshow/);
 assert.match(showcase, /aria-pressed=\{isPaused\}/);
 assert.match(showcase, /faPause/);
 assert.match(showcase, /faPlay/);
 assert.match(styles, /@keyframes showcase-progress/);
 assert.match(styles, /animation-play-state: paused/);
 assert.match(showcase, /onAnimationIteration/);
 assert.match(showcase, /setActiveSlide/);
});

test("mobile layout preserves homepage hierarchy, slider spacing, and legal footer", () => {
 const showcaseStyles = source("components/showcase.module.scss");
 const sliderStyles = source("components/concertslider.module.scss");
 const main = source("components/main.tsx");
 const footer = source("components/footer.tsx");
 const footerStyles = source("components/footer.module.scss");
 assert.match(showcaseStyles, /font-size: clamp\(2rem, 7vw, 2\.6rem\)/);
 assert.match(sliderStyles, /swiper-pagination\) \{ bottom: 4\.5rem; \}/);
 assert.match(main, /<Footer \/>/);
 assert.match(footer, /<Nav\.Legal \/>/);
 assert.match(footerStyles, /breakpoint\(md\)[\s\S]*display: none/);
});

test("about and concerts showcases share the animated heading treatment", () => {
 const about = source("app/about/page.tsx");
 const concerts = source("app/concerts/page.tsx");
 const heroIntro = source("components/hero-intro.tsx");
 assert.match(about, /<HeroIntro title=\{title\}>/);
 assert.match(concerts, /<HeroIntro title="Upcoming Concerts">/);
 assert.match(heroIntro, /staggerChildren/);
 assert.match(heroIntro, /scaleX: 0/);
 assert.match(heroIntro, /useReducedMotion/);
});

test("concert page provides complete event SEO and social metadata", () => {
 const page = source("app/concerts/america250/page.tsx");
 assert.match(page, /title = "America 250 Concert"/);
 assert.match(page, /keywords:\s*\[/);
 assert.match(page, /robots:\s*\{/);
 assert.match(page, /siteName: "Syracuse University Brass Ensemble"/);
 assert.match(page, /"@type": "MusicEvent"/);
 assert.match(page, /"@type": "BreadcrumbList"/);
 assert.match(page, /streetAddress: "121 Crouse Drive"/);
 assert.match(page, /mainEntityOfPage: CANONICAL_URL/);
});

test("dedicated event pages publish free structured-data offers", () => {
 const hornsAndHarmonies = source("app/concerts/2026-27/dec13-horns-and-harmonies-concert/page.tsx");
 const masterClass = source("app/concerts/america250/master-class/page.tsx");

 assert.match(hornsAndHarmonies, /offers:\s*\{\s*"@type": "Offer",\s*url,\s*price: "0",\s*priceCurrency: "USD",\s*availability: "https:\/\/schema\.org\/InStock",\s*\}/);
 assert.match(masterClass, /offers:\s*\{\s*"@type": "Offer",\s*url: CANONICAL_URL,\s*price: "0",\s*priceCurrency: "USD",\s*availability: "https:\/\/schema\.org\/InStock",\s*\}/);
});

test("concert sections use accessible contextual Font Awesome icons", () => {
 const page = source("app/concerts/america250/page.tsx");
 for (const icon of ["faLandmark", "faGraduationCap", "faBookOpen", "faCircleInfo"]) {
  assert.match(page, new RegExp(`icon=\\{${icon}\\} aria-hidden="true"`));
 }
 assert.match(page, /className=\{styles\.sectionHeadingIcon\}/);
});

test("concert page displays an accessible visual breadcrumb trail", () => {
 const page = source("app/concerts/america250/page.tsx");
 assert.match(page, /<nav className=\{styles\.breadcrumbs\} aria-label="Breadcrumb">/);
 assert.match(page, /icon=\{faHouse\} aria-hidden="true"/);
 assert.match(page, /<Link href="\/concerts">Concerts<\/Link>/);
 assert.match(page, /<span aria-current="page">America 250<\/span>/);
});

test("concert program retains both ensembles, numbered sections, and official Army link", () => {
 const page = source("app/concerts/america250/page.tsx");
 assert.match(page, /src="\/syracuse-university-brass-ensemble-2025\.webp"/);
 assert.match(page, /src="\/america250\/10th-mountain-division-band\.jpg"/);
 assert.match(page, /programNumber[^>]*>1</);
 assert.match(page, /programNumber[^>]*>2</);
 assert.match(page, /programNumber[^>]*>3</);
 assert.match(page, /Syracuse University Brass Ensemble/);
 assert.match(page, /10th Mountain Division Band/);
 assert.match(page, /Joint finale/);
 assert.match(page, /https:\/\/home\.army\.mil\/drum\/units-tenants\/10th-mountain-division-band/);
});

test("visitor information separates concert arrival, parking, and accommodations", () => {
 const page = source("app/concerts/america250/page.tsx");
 for (const heading of ["Concert arrival", "Parking", "Accommodations"]) {
  assert.match(page, new RegExp(`<h3>${heading}<\\/h3>`));
 }
 assert.match(page, /Irving Garage/);
 assert.match(page, /Stadium Pl/);
 assert.match(page, /google\.com\/maps\/search/);
 assert.match(page, /target="_blank" rel="noopener noreferrer"/);
 assert.match(page, /Parking is free/);
});

test("master class routes preserve event details while showing registration is closed", () => {
 const landing = source("app/concerts/america250/master-class/page.tsx");
 const rsvp = source("app/concerts/america250/master-class/rsvp/page.tsx");
 assert.match(landing, /High school, college, and community musicians/);
 assert.match(landing, /<nav className=\{styles\.breadcrumbs\} aria-label="Breadcrumb">/);
 assert.match(landing, /<span aria-current="page">Masterclass<\/span>/);
 assert.match(landing, /Registration Is Closed/);
 assert.match(landing, /Registered participants should arrive around 3:45 p\.m\./);
 assert.match(rsvp, /Masterclass Registration Is Closed/);
 assert.doesNotMatch(rsvp, /RegistrationOptions/);
 assert.match(rsvp, /<nav className=\{styles\.breadcrumbs\} aria-label="Breadcrumb">/);
 assert.match(rsvp, /<Link href="\/concerts\/america250\/master-class">Masterclass<\/Link>/);
 assert.match(rsvp, /<span aria-current="page">RSVP<\/span>/);
 assert.match(landing, /concert is open to the public/);
 assert.match(landing, /Parking is free/);
 assert.match(rsvp, /concert is open to the public/);
 assert.match(rsvp, /mailto:subrass@syr\.edu/);
});

test("RSVP form requires student, parent, school, grade, instrument, and instructor details", () => {
 const form = source("app/master-class/registration-form.tsx");
 for (const name of ["firstName", "lastName", "school", "gradeLevel", "email", "instrument", "parentName", "parentEmail", "parentPhone", "teacherName", "teacherEmail"]) {
  assert.match(form, new RegExp(`name="${name}"[^>]*required|required[^>]*name="${name}"`), `${name} should be required`);
 }
 for (const instrument of ["Flute", "Clarinet", "Saxophone", "Trumpet", "French horn", "Trombone", "Tuba", "Percussion"]) {
  assert.match(form, new RegExp(`"${instrument}"`));
 }
 assert.match(form, /Instrument \*/);
 assert.match(form, /<option>Other<\/option>/);
 assert.match(form, /instrument === "Other"/);
 assert.match(form, /name="otherInstrument" required/);
 assert.doesNotMatch(form, /Voice/);
 assert.doesNotMatch(form, /Piano|keyboard/i);
 assert.doesNotMatch(form, /Violin|Viola|Cello|Double bass|Guitar/);
 assert.match(form, /School name \*/);
 assert.match(form, />Student information</);
 assert.match(form, />Parent or guardian information</);
 assert.match(form, />Music instructor</);
 assert.doesNotMatch(form, /name="phone"/);
 assert.match(form, /name="parentPhone"[^>]*required|required[^>]*name="parentPhone"/);
 assert.doesNotMatch(form, /Grade [6-8]/);
 assert.doesNotMatch(form, />College</);
 assert.doesNotMatch(form, />Adult</);
});

test("educator registration implementation remains available for future events", () => {
 const page = source("app/concerts/america250/master-class/rsvp/page.tsx");
 const options = source("app/master-class/registration-options.tsx");
 const educatorForm = source("app/master-class/educator-registration-form.tsx");
 const route = source("app/api/master-class/register-educator/route.ts");
 const schema = source("database/master-class-registrations.sql");
 assert.doesNotMatch(page, /RegistrationOptions/);
 assert.match(options, /Individual registration/);
 assert.match(options, /Music educator registration/);
 assert.match(educatorForm, /Add another student/);
 assert.match(educatorForm, /Student email address/);
 assert.match(educatorForm, /primary contact for this group/);
 assert.match(route, /sql\.transaction/);
 assert.match(route, /registration_group_id/);
 assert.match(schema, /registration_source text not null default 'individual'/);
 assert.match(schema, /registration_group_id text/);
 assert.match(schema, /alter column email drop not null/);
});

test("RSVP page offers an independent college and community musician flow", () => {
 const options = source("app/master-class/registration-options.tsx");
 const form = source("app/master-class/community-registration-form.tsx");
 const route = source("app/api/master-class/register-community/route.ts");
 const admin = source("app/master-class/admin/page.tsx");
 assert.match(options, /College &amp; community musicians/);
 assert.match(options, /age 18 and older/);
 assert.match(form, /Musician information/);
 assert.match(form, /College, ensemble, or musical affiliation/);
 for (const name of ["firstName", "lastName", "email", "instrument"]) {
  assert.match(form, new RegExp(`name="${name}"[^>]*required|required[^>]*name="${name}"`));
 }
 assert.doesNotMatch(form, /parentName|teacherName|gradeLevel/);
 assert.match(form, /name="ageConfirmed"[^>]*required|required[^>]*name="ageConfirmed"/);
 assert.match(route, /registration_source/);
 assert.match(route, /\$\{"community"\}/);
 assert.match(admin, /College\/community musician/);
});

test("database and admin tools retain parent and instructor contact fields", () => {
 const schema = source("database/master-class-registrations.sql");
 const admin = source("app/master-class/admin/page.tsx");
 const route = source("app/api/master-class/register/route.ts");
 for (const column of ["teacher_name", "teacher_email", "teacher_phone"]) {
  assert.match(schema, new RegExp(column));
  assert.match(route, new RegExp(column));
 }
 for (const column of ["parent_name", "parent_email", "parent_phone"]) {
  assert.match(schema, new RegExp(column));
  assert.match(route, new RegExp(column));
 }
 assert.match(admin, /row\.parent_email/);
 assert.match(admin, /row\.teacher_email/);
 assert.match(admin, /row\.teacher_phone/);
});

test("navigation features Horns and Harmonies while America 250 keeps its canonical routes", () => {
 const nav = source("components/nav.tsx");
 const config = source("next.config.js");
 const sitemap = source("app/sitemap.ts");
 assert.match(nav, /title: "Horns and Harmonies"[\s\S]*path: "\/concerts\/2026-27\/dec13-horns-and-harmonies-concert"/);
 assert.doesNotMatch(nav, /title: "America 250"/);
 assert.doesNotMatch(nav, /title: "Master Class"/);
 assert.match(config, /source: '\/master-class'[\s\S]*destination: '\/concerts\/america250\/master-class'/);
 assert.match(config, /celebrate-americas-250th-anniversary-concert'[\s\S]*destination: '\/concerts\/america250'/);
 assert.doesNotMatch(sitemap, /"\/concerts\/america250\/master-class\/rsvp"/);
 assert.match(sitemap, /"\/concerts\/america250\/program"/);
 assert.doesNotMatch(sitemap, /changeFrequency/);
 assert.match(sitemap, /\["", "\/about"/);
 assert.match(sitemap, /normalizeSitemapPath/);
 assert.match(source("app/concerts/america250/master-class/rsvp/page.tsx"), /robots: \{ index: false, follow: true \}/);
 assert.match(source("lib/utilities.js"), /concert\?\.uri\?\.replace\(\/\\\/\+\$\//);
});

test("Hendricks Chapel venue preserves showcase and practical visitor information", () => {
 const venue = source("app/concerts/venues/[slug]/page.tsx");
 const venueStyles = source("app/concerts/venues/[slug]/venue.module.scss");
 assert.match(venue, /className=\{styles\.heroImage\}/);
 assert.match(venue, /The spiritual heart of Syracuse University/);
 assert.match(venue, /Visitor parking may be available at Irving Garage and University Avenue Garage/);
 assert.match(venue, /Parking is free/);
 assert.doesNotMatch(venue, /pay parking|cashless/i);
 assert.match(venue, /Review visitor parking information/);
 assert.match(venue, /View complete accessibility details/);
 assert.match(venue, /315-443-2901/);
 assert.doesNotMatch(venue, /Explore the history of Hendricks Chapel/);
 assert.match(venueStyles, /text-wrap:\s*pretty/);
 assert.match(venueStyles, /orphans:\s*3/);
 assert.match(venueStyles, /widows:\s*3/);
});

test("smooth section navigation respects reduced-motion preferences", () => {
 const globalStyles = source("styles/global.scss");
 const pageStyles = source("app/concerts/america250/america250.module.scss");
 const layout = source("app/layout.tsx");
 assert.match(globalStyles, /scroll-behavior:\s*smooth/);
 assert.match(layout, /<html lang="en" data-scroll-behavior="smooth">/);
 assert.match(globalStyles, /prefers-reduced-motion:\s*reduce[\s\S]*scroll-behavior:\s*auto/);
 for (const id of ["details", "masterclass", "program", "parking"]) assert.match(pageStyles, new RegExp(`#${id}`));
});

test("closed-registration callout heading has accessible contrast", () => {
 const landing = source("app/concerts/america250/master-class/page.tsx");
 assert.match(landing, /<Heading level=\{2\} color="white"[^>]*>Registration Is Closed<\/Heading>/);
});

test("public registration pages and APIs are closed", () => {
 const status = source("lib/master-class-registration-status.ts");
 const rsvp = source("app/concerts/america250/master-class/rsvp/page.tsx");
 assert.match(status, /MASTER_CLASS_REGISTRATION_OPEN = false/);
 assert.match(rsvp, /Online registration for the musician masterclass is now closed/);
 assert.doesNotMatch(rsvp, /RegistrationOptions/);
 for (const route of [
  "app/api/master-class/register/route.ts",
  "app/api/master-class/register-educator/route.ts",
  "app/api/master-class/register-community/route.ts",
 ]) {
  const contents = source(route);
  assert.match(contents, /if \(!MASTER_CLASS_REGISTRATION_OPEN\)/);
  assert.match(contents, /status: 410/);
 }
});

test("digital America 250 program is public and linked", () => {
 const landing = source("app/concerts/america250/page.tsx");
 const program = source("app/concerts/america250/program/page.tsx");
 assert.match(landing, /href="\/concerts\/america250\/program">View the digital concert program/);
 assert.match(program, /robots: \{ index: true, follow: true \}/);
});

test("masterclass resource page supports continued practice and reflection", () => {
 const page = source("app/concerts/america250/master-class/resources/page.tsx");
 const notes = source("app/concerts/america250/master-class/resources/reflection-notes.tsx");
 const sitemap = source("app/sitemap.ts");
 assert.match(page, /Keep the Music Going/);
 assert.match(page, /Your Masterclass Resource Collection/);
 assert.match(page, /Bring One Idea Into Your Next Practice Session/);
 assert.match(page, /Listen With Curiosity/);
 assert.match(page, /Notes to Take Home/);
 assert.match(notes, /window\.localStorage/);
 assert.match(notes, /window\.print\(\)/);
 assert.match(sitemap, /"\/concerts\/america250\/master-class\/resources"/);
});

test("health check blocks production vulnerabilities while reporting development advisories", () => {
 const health = source("scripts/health-check.sh");
 assert.match(health, /npm audit --omit=dev --audit-level=low/);
 assert.match(health, /run_warning_check "Development dependency advisory report"/);
});

test("registration persists before sending a non-fatal email notification", () => {
 const route = source("app/api/master-class/register/route.ts");
 const insertPosition = route.indexOf("insert into master_class_registrations");
 const notificationPosition = route.indexOf("await sendMasterClassNotification");
 assert.ok(insertPosition > -1 && notificationPosition > insertPosition);
 assert.match(route, /try \{\s*await sendMasterClassNotification[\s\S]*catch \(notificationError\)/);
 assert.match(route, /returning id/);
});

test("community registration sends independent admin and registrant emails after persistence", () => {
 const route = source("app/api/master-class/register-community/route.ts");
 const insertPosition = route.indexOf("insert into master_class_registrations");
 const adminPosition = route.indexOf("await sendMasterClassNotification");
 const confirmationPosition = route.indexOf("await sendMasterClassConfirmation");
 assert.ok(insertPosition > -1 && adminPosition > insertPosition && confirmationPosition > adminPosition);
 assert.match(route, /registrationType: "community"/);
 assert.match(route, /email: registration\.email, firstName: registration\.firstName/);
 assert.match(route, /catch \(notificationError\)/);
 assert.match(route, /catch \(confirmationError\)/);
});

test("admin provides authenticated create, update, archive, and restore operations", () => {
 const createRoute = source("app/api/master-class/admin/registrations/route.ts");
 const recordRoute = source("app/api/master-class/admin/registrations/[id]/route.ts");
 const adminPage = source("app/master-class/admin/page.tsx");
 assert.match(createRoute, /isAdminAuthenticated/);
 assert.match(createRoute, /insert into master_class_registrations/);
 assert.match(recordRoute, /isAdminAuthenticated/);
 assert.match(recordRoute, /update master_class_registrations set first_name/);
 assert.match(recordRoute, /deleted_at = now\(\)/);
 assert.match(recordRoute, /deleted_at = null/);
 assert.match(adminPage, /Add registration/);
 assert.match(adminPage, /View and edit/);
});
