import { describe, expect, it } from 'bun:test';
import { PAGES } from '@packages/sanity/constants/pages-slugs';

import { products } from './index.data';
import { listedProducts } from './listed-products';

describe('listedProducts', () => {
  it('leaves the girls trip off the products index', () => {
    const text = JSON.stringify(listedProducts);

    expect(text).not.toContain(PAGES.LV.PRODUCTS_GIRLS_TRIP);
    expect(text.toLowerCase()).not.toContain('meiten');
  });

  it('keeps every other product, in order', () => {
    expect(listedProducts.map((product) => product.thumbnailSrc)).toEqual([
      '/images/srilanka-lv_product_thumb-2.webp',
      '/images/srilanka-lv_product_thumb-3.webp',
    ]);
  });

  it('keeps the girls trip in the shared list for its other readers', () => {
    expect(products.some((product) => product.slug === PAGES.LV.PRODUCTS_GIRLS_TRIP)).toBe(true);
  });
});
