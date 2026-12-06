'use client';

import { PAGES } from '@packages/sanity/constants/pages-slugs';
import clsx from 'clsx';
import { usePathname } from 'next/navigation';
import type { FunctionComponent } from 'react';

import { FooterAboutMe } from '../footer-about-me';
import { FooterLinks } from '../footer-links';
import { FooterNewsletterForm } from '../footer-newsletter-form';
import { FooterProducts } from '../footer-products';
import { FooterSocials } from '../footer-socials';
import { footerColumnsStyle, footerSeamlessStyle, footerStyle } from './styles.css';

/*
 * Direction contract (impeccable)
 * THESIS: The footer is Grieta's back cover: after any page she personally hands the
 * reader her three offers. It refuses the anonymous equal-columns link dump.
 * OWN-WORLD: incumbent srilanka.lv: cream/deep-maroon ground, coral #ee5253 links with
 * the color-dodge highlight swipe, Comme, pill chips, rounded photo cards, her signature.
 * STORY: the reader finishes an article, recognizes Grieta, sees three photo-led offers,
 * clicks one; guide links, newsletter and socials catch everyone else.
 * FIRST VIEWPORT: full-bleed tinted band; a row of three product photo cards leads;
 * below a hairline: her story with signature, guide links, newsletter plus socials.
 * FORM: crafted footer extension of the incumbent world; local extension, no seed.
 */
// The products index is itself the product listing (what it offers is set in
// products-page/listed-products.ts), so the footer there drops the "Mani
// produkti" cards and the full-bleed hairline band. Both EN (SSR) and LV
// (client) pathnames are covered for the rewrite duality.
//
// The girls trip page drops them too: it ends on its own call to action, and
// the cards would only list the same trip again.
//
// The pillar guide keeps them: someone who reaches the end of 3,500 words is
// the best-qualified reader on the site, and the cards are the only place all
// three offers appear with a photo.
const pathsWithoutProducts = [
  `/${PAGES.EN.PRODUCTS}`,
  `/${PAGES.LV.PRODUCTS}`,
  `/${PAGES.EN.PRODUCTS}/${PAGES.EN.PRODUCTS_GIRLS_TRIP}`,
  `/${PAGES.LV.PRODUCTS}/${PAGES.LV.PRODUCTS_GIRLS_TRIP}`,
];

export const Footer: FunctionComponent = () => {
  const pathname = usePathname();
  const withoutProducts = pathsWithoutProducts.includes(pathname);

  return (
    <footer className={clsx(footerStyle, withoutProducts && footerSeamlessStyle)}>
      {!withoutProducts && <FooterProducts />}
      <div className={footerColumnsStyle}>
        <FooterAboutMe />
        <FooterLinks />
        <div>
          <FooterNewsletterForm />
          <FooterSocials />
        </div>
      </div>
    </footer>
  );
};
