import { describe, expect, it } from 'bun:test';

import { resolveDeepLinkProduct } from './ask-grieta-products';

describe('resolveDeepLinkProduct', () => {
  it('preselects the topic a ?ask=<alias> link names', () => {
    expect(resolveDeepLinkProduct('call')).toBe('consultation');
    expect(resolveDeepLinkProduct('consultation')).toBe('consultation');
    expect(resolveDeepLinkProduct('plan')).toBe('travel-plan');
    expect(resolveDeepLinkProduct('PLAN')).toBe('travel-plan');
  });

  it('opens with no topic for the retired girls trip links, a bare ?ask and unknown values', () => {
    expect(resolveDeepLinkProduct('trip')).toBeNull();
    expect(resolveDeepLinkProduct('girls-trip')).toBeNull();
    expect(resolveDeepLinkProduct('')).toBeNull();
    expect(resolveDeepLinkProduct(null)).toBeNull();
    expect(resolveDeepLinkProduct('yacht')).toBeNull();
  });
});
