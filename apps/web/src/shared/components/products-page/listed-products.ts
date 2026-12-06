import { PAGES } from '@packages/sanity/constants/pages-slugs';

import { products } from './index.data';

// The products index no longer offers the girls trip: its page is retired and
// redirects to the travel guide. The entry stays in `products` for the readers
// that still look it up by slug.
export const listedProducts = products.filter(
  (product) => product.slug !== PAGES.LV.PRODUCTS_GIRLS_TRIP,
);
