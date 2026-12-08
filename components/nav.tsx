// @ts-nocheck
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import classNames from "classnames/bind";
import Paragraph from "./paragraph";
import PasswordModal from "./passwordmodal";
import * as styles from "./nav.module.scss";

let cx = classNames.bind(styles);

const navLinks = [
 {
  title: "Home",
  path: "/",
 },
 {
  title: "About",
  path: "/about",
 },
 {
  title: "Concerts",
  path: "/concerts",
 },
 {
  title: "Musicians",
  path: "/ensembles",
 },
 {
  title: "FAQ",
  path: "/faq",
 },
 {
  title: "Contact",
  path: "/contact",
 },
 {
  title: "Horns and Harmonies",
  path: "/concerts/2026-27/dec13-horns-and-harmonies-concert",
 },
];

const Nav = () => {
 const pathname = usePathname();
 let navClasses = cx({
  nav: true,
 });
 return (
  <nav className={navClasses}>
   <ul>
    {navLinks.map((navLink, index) => {
     const { path, title } = navLink;
     return (
      <li key={index}>
             <Link href={path} className={pathname == path ? styles.active : ""}>
                {title}
             </Link>
      </li>
     );
    })}
   </ul>
  </nav>
 );
};
const SocialNav = () => {
 let socialNavClasses = cx({
  socialnav: true,
 });
 return (
  <nav className={socialNavClasses}>
   <ul>
    <li>
     <a href="http://facebook.com/subrass" target="_blank">
      Facebook
     </a>
    </li>
    <li>
     <a href="http://soundcloud.com/thesubrass" target="_blank">
      Soundcloud
     </a>
    </li>
    <li>
     <a href="http://youtube.com/thesubrass" target="_blank">
      YouTube
     </a>
    </li>
   </ul>
  </nav>
 );
};
Nav.SocialNav = SocialNav;
const Members = () => {
 const [isModalOpen, setIsModalOpen] = useState(false);

 const handleLinkClick = () => {
  setIsModalOpen(true);
 };

 return (
  <nav className={styles.socialnav}>
   <ul>
    <li onClick={handleLinkClick}>Members login</li>
   </ul>
   {isModalOpen && (
    <PasswordModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
   )}
  </nav>
 );
};
Nav.Members = Members;
const Legal = () => {
 const currentYear = new Date().getFullYear();

 return (
  <div className={styles.legalNav}>
   <p>&copy; {currentYear} Syracuse University.</p>
   <nav aria-label="Legal and accessibility">
    <a href="https://www.syracuse.edu/privacy-policy/">Privacy Policy</a>
    <a href="https://www.syracuse.edu/about/accessibility/">Accessibility</a>
   </nav>
  </div>
 );
};
Nav.Legal = Legal;
const Mobile = ({ onNavigate }) => {
 const pathname = usePathname();
 let mobileNavClasses = cx({
  mobileNav: true,
 });
 return (
  <nav className={mobileNavClasses}>
   <ul>
    {navLinks.map((navLink, index) => {
     const { path, title } = navLink;
     return (
      <li key={index}>
             <Link href={path} className={pathname == path ? styles.active : ""} onClick={onNavigate}>
                {title}
             </Link>
      </li>
     );
    })}
   </ul>
  </nav>
 );
};
Nav.Mobile = Mobile;
export default Nav;
