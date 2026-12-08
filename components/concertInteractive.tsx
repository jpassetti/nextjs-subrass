// @ts-nocheck
"use client";

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import ButtonUI from './buttonui';
import ConcertList from './concertList';
import ConcertSlider from './concertSlider';
import Heading from './heading';
import Row from './row';
import Section from './section'
import { getConcertDate } from '../lib/utilities';
import styles from './concertInteractive.module.scss';

const ConcertInteractive = ({ sectionTitle = "", label, concerts, listOnly = false, removeExpiredConcerts = false }) => {
    const [displayAsList, setDisplayAsList] = useState(listOnly);
    const [visibleConcerts, setVisibleConcerts] = useState(concerts);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        if (!removeExpiredConcerts) return;

        let timeoutId;
        const updateConcerts = () => {
            const now = Date.now();
            const upcomingConcerts = concerts.filter(({ node }) => {
                return new Date(getConcertDate(node)).getTime() >= now;
            });
            setVisibleConcerts(upcomingConcerts);

            const nextExpiry = upcomingConcerts.reduce((nearest, { node }) => {
                const concertTime = new Date(getConcertDate(node)).getTime();
                return Number.isFinite(concertTime) ? Math.min(nearest, concertTime) : nearest;
            }, Number.POSITIVE_INFINITY);

            if (Number.isFinite(nextExpiry)) {
                const delay = Math.min(Math.max(nextExpiry - Date.now() + 1, 0), 2147483647);
                timeoutId = window.setTimeout(updateConcerts, delay);
            }
        };

        updateConcerts();
        return () => window.clearTimeout(timeoutId);
    }, [concerts, removeExpiredConcerts]);

    const displayedConcerts = removeExpiredConcerts ? visibleConcerts : concerts;

    return <Section>
        <Row justifyContent="space-between" alignItems="center" marginTop={2}>
            <Heading level={2} className={sectionTitle ? styles.sectionHeading : ""} marginLeft={1}>
                {sectionTitle ? <>
                    <span className={styles.sectionTitle}>{sectionTitle}</span>
                    <span className={styles.year}>{label}</span>
                </> : label}
            </Heading>
            {!listOnly ? (
                <div>
                    <ButtonUI 
                        icon='gallery' 
                        clickHandler={() => setDisplayAsList(false)}
                        isActive={!displayAsList ? true : false}
                        />
                    <ButtonUI 
                        icon='list' 
                        clickHandler={() => setDisplayAsList(true)}
                        isActive={displayAsList ? true : false}
                     />
                </div>
            ) : null}
        </Row>
		{displayedConcerts.length === 0 ? null : (
			<AnimatePresence initial={false} mode="wait">
				<motion.div
					key={displayAsList ? "list" : "slider"}
					initial={reduceMotion ? false : { opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
					transition={{ duration: reduceMotion ? 0 : .2, ease: "easeOut" }}
				>
					{displayAsList ? (
						<ConcertList concerts={displayedConcerts} />
					) : (
						<ConcertSlider concerts={displayedConcerts} />
					)}
				</motion.div>
			</AnimatePresence>
		)}
	</Section>
}
export default ConcertInteractive;
