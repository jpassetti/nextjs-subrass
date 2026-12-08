// @ts-nocheck
import styles from './main.module.scss'
import Footer from './footer'
import AnnouncementBanner from './announcement-banner'
import { HornsAndHarmoniesBanner } from './horns-and-harmonies-promo'
import { promoEnd } from '../lib/horns-and-harmonies-event'

const Main = ({children}) => {
	return <main className={styles.main}>
		<AnnouncementBanner />
		<HornsAndHarmoniesBanner initiallyActive={Date.now() < promoEnd} />
		<div className={styles.content}>{children}</div>
		<Footer />
	</main>
}
export default Main;
