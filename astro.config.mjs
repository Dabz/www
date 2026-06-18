// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  adapter: cloudflare({
    imageService: "compile"
  }),
  integrations: [mdx()],
  output: "static",
  fonts: [{ 
    provider: fontProviders.google(),
    name: "Playfair Display",
    cssVariable: "--font-playfair-display",
    weights: [400, 500, 600, 700],
    display: "swap"
  }, {
    provider: fontProviders.google(),
    name: "Inter",
    cssVariable: "--font-inter",
    weights: [300, 400, 500, 600, 700],
    styles: ["normal"],
    display: "swap"
  }]
});
