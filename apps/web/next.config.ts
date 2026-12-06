import path from 'node:path';
import { PAGES, RETIRED_PAGES } from '@packages/sanity/constants/pages-slugs';
import { createVanillaExtractPlugin } from '@vanilla-extract/next-plugin';
import type { NextConfig } from 'next';

import packageJson from '../../package.json' with { type: 'json' };

const withVanillaExtract = createVanillaExtractPlugin({
  unstable_turbopack: { mode: 'auto' },
});

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
      {
        protocol: 'https',
        hostname: 'www.gstatic.com',
      },
      {
        // YouTube poster frames for the click-to-load video facade.
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
    ],
    qualities: [75, 100],
  },
  rewrites: async () => {
    return [
      {
        // The app router ignores dot-prefixed folders, so /.well-known/*
        // routes live under app/well-known/*.
        source: '/.well-known/:path*',
        destination: '/well-known/:path*',
      },
      {
        source: `/${PAGES.LV.HOME}`,
        destination: `/${PAGES.EN.HOME}`,
      },
      {
        source: `/${PAGES.LV.PRODUCTS}`,
        destination: `/${PAGES.EN.PRODUCTS}`,
      },
      // No rewrite for the girls trip address: it redirects to the pillar guide
      // (see redirects below), so its route is not served publicly.
      {
        source: `/${PAGES.LV.ABOUT_ME}`,
        destination: `/${PAGES.EN.ABOUT_ME}`,
      },
      {
        source: `/${PAGES.LV.FLIGHT_TICKETS}`,
        destination: `/${PAGES.EN.FLIGHT_TICKETS}`,
      },
      {
        source: `/${PAGES.LV.BLOGS}`,
        destination: `/${PAGES.EN.BLOGS}`,
      },
      {
        source: `/${PAGES.LV.BLOGS}/:slug`,
        destination: `/${PAGES.EN.BLOGS}/:slug`,
      },
      {
        source: `/${PAGES.LV.INFO_WHAT_TO_DO}`,
        destination: `/${PAGES.EN.INFO_WHAT_TO_DO}`,
      },
      {
        source: `/${PAGES.LV.INFO_WHERE_TO_STAY}`,
        destination: `/${PAGES.EN.INFO_WHERE_TO_STAY}`,
      },
      {
        source: `/${PAGES.LV.INFO_DAILY_BUDGET}`,
        destination: `/${PAGES.EN.INFO_DAILY_BUDGET}`,
      },
      {
        source: `/${PAGES.LV.INFO_BEST_TIME_TO_TRAVEL}`,
        destination: `/${PAGES.EN.INFO_BEST_TIME_TO_TRAVEL}`,
      },
      {
        source: `/${PAGES.LV.INFO_HOW_LONG_TO_GO}`,
        destination: `/${PAGES.EN.INFO_HOW_LONG_TO_GO}`,
      },
      {
        source: `/${PAGES.LV.INFO_VISA}`,
        destination: `/${PAGES.EN.INFO_VISA}`,
      },
      {
        source: `/${PAGES.LV.INFO_TRANSPORT}`,
        destination: `/${PAGES.EN.INFO_TRANSPORT}`,
      },
      {
        source: `/${PAGES.LV.GUIDE_TRIP}`,
        destination: `/${PAGES.EN.GUIDE_TRIP}`,
      },
    ];
  },
  redirects: async () => {
    return [
      {
        source: `/${PAGES.EN.PRODUCTS}`,
        destination: `/${PAGES.LV.PRODUCTS}`,
        permanent: true,
      },
      // The girls trip page now lives on as part of the pillar guide "Ceļojums
      // uz Šrilanku". Its public address and both internal ones go straight to
      // the guide in one hop. Permanent: Google should transfer the history.
      ...[
        `/${PAGES.LV.PRODUCTS}/${PAGES.LV.PRODUCTS_GIRLS_TRIP}`,
        `/${PAGES.EN.PRODUCTS_GIRLS_TRIP}`,
        `/${PAGES.EN.PRODUCTS}/${PAGES.EN.PRODUCTS_GIRLS_TRIP}`,
      ].map((source) => ({
        source,
        destination: `/${PAGES.LV.GUIDE_TRIP}`,
        permanent: true,
      })),
      // Short campaign URL for Instagram ads and bio links. Temporary (307)
      // so it can point at whichever campaign is running.
      {
        source: '/celojums',
        destination: `/${PAGES.LV.GUIDE_TRIP}`,
        permanent: false,
      },
      // Per-audience short links for the Meta DM ad greetings. Meta caps the
      // greeting at 300 characters, which a full UTM query string overflows, so
      // the greeting carries a short path and the UTM tagging happens here.
      ...[
        { path: 'dm-w', content: 'warm' },
        { path: 'dm-lv', content: 'cold-lv' },
        { path: 'dm-d', content: 'cold-diaspora' },
      ].map(({ path, content }) => ({
        source: `/celojums/${path}`,
        destination: `/${PAGES.LV.GUIDE_TRIP}?utm_source=ig&utm_medium=dm-ad&utm_campaign=girls-trip-jan27&utm_content=${content}`,
        permanent: false,
      })),
      // The consultation and holiday-plan pages are retired but still indexed
      // by Google, so every historical URL lands on the pillar guide, where the
      // girls trip address itself redirects.
      // Temporary (307) so the URLs can come back if those pages ship later.
      ...[
        {
          en: RETIRED_PAGES.EN.PRODUCTS_CONSULTATION,
          lv: RETIRED_PAGES.LV.PRODUCTS_CONSULTATION,
        },
        {
          en: RETIRED_PAGES.EN.PRODUCTS_HOLIDAY_PLAN,
          lv: RETIRED_PAGES.LV.PRODUCTS_HOLIDAY_PLAN,
        },
      ].flatMap(({ en, lv }) =>
        [`/${en}`, `/${PAGES.EN.PRODUCTS}/${en}`, `/${PAGES.LV.PRODUCTS}/${lv}`].map((source) => ({
          source,
          destination: `/${PAGES.LV.GUIDE_TRIP}`,
          permanent: false,
        })),
      ),
      {
        source: `/${PAGES.EN.ABOUT_ME}`,
        destination: `/${PAGES.LV.ABOUT_ME}`,
        permanent: true,
      },
      {
        source: `/${PAGES.EN.FLIGHT_TICKETS}`,
        destination: `/${PAGES.LV.FLIGHT_TICKETS}`,
        permanent: true,
      },
      // The contact page is retired: its details live in the footer on every
      // page. Temporary (307) like the other retired pages.
      ...[`/${RETIRED_PAGES.EN.CONTACT}`, `/${RETIRED_PAGES.LV.CONTACT}`].map((source) => ({
        source,
        destination: '/',
        permanent: false,
      })),
      {
        source: `/${PAGES.EN.BLOGS}`,
        destination: `/${PAGES.LV.BLOGS}`,
        permanent: true,
      },
      // The blog post "Ceļojums uz Šrilanku" was promoted to the top-level
      // pillar guide. Both the LV and the EN post URLs go straight to it, and
      // they sit before the generic blog redirect so the EN one does not hop
      // through /blogi first. Permanent: Google should transfer the history.
      ...[`/${PAGES.LV.BLOGS}`, `/${PAGES.EN.BLOGS}`].map((blogPath) => ({
        source: `${blogPath}/${PAGES.LV.GUIDE_TRIP}`,
        destination: `/${PAGES.LV.GUIDE_TRIP}`,
        permanent: true,
      })),
      {
        source: `/${PAGES.EN.BLOGS}/:slug`,
        destination: `/${PAGES.LV.BLOGS}/:slug`,
        permanent: true,
      },
      {
        source: `/${PAGES.EN.INFO_WHAT_TO_DO}`,
        destination: `/${PAGES.LV.INFO_WHAT_TO_DO}`,
        permanent: true,
      },
      {
        source: `/${PAGES.EN.INFO_WHERE_TO_STAY}`,
        destination: `/${PAGES.LV.INFO_WHERE_TO_STAY}`,
        permanent: true,
      },
      {
        source: `/${PAGES.EN.INFO_DAILY_BUDGET}`,
        destination: `/${PAGES.LV.INFO_DAILY_BUDGET}`,
        permanent: true,
      },
      {
        source: `/${PAGES.EN.INFO_BEST_TIME_TO_TRAVEL}`,
        destination: `/${PAGES.LV.INFO_BEST_TIME_TO_TRAVEL}`,
        permanent: true,
      },
      {
        source: `/${PAGES.EN.INFO_HOW_LONG_TO_GO}`,
        destination: `/${PAGES.LV.INFO_HOW_LONG_TO_GO}`,
        permanent: true,
      },
      {
        source: `/${PAGES.EN.INFO_VISA}`,
        destination: `/${PAGES.LV.INFO_VISA}`,
        permanent: true,
      },
      {
        source: `/${PAGES.EN.INFO_TRANSPORT}`,
        destination: `/${PAGES.LV.INFO_TRANSPORT}`,
        permanent: true,
      },
      {
        source: `/${PAGES.EN.GUIDE_TRIP}`,
        destination: `/${PAGES.LV.GUIDE_TRIP}`,
        permanent: true,
      },
    ];
  },
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Link',
            value:
              '</llms.txt>; rel="llms-txt", </llms.txt>; rel="describedby"; type="text/markdown", </.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
          },
        ],
      },
    ];
  },
  output: 'standalone',
  outputFileTracingRoot: path.join(import.meta.dirname, '../../'),
  deploymentId: `v${packageJson.version.replaceAll('.', '-')}`,
  reactCompiler: true,
};

export default withVanillaExtract(nextConfig);
