// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import sitemap from '@astrojs/sitemap';
import partytown from '@astrojs/partytown';
import compress from '@playform/compress';
import format from '@playform/format';
import inline from '@playform/inline';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
	site: 'https://translux.dev',
	integrations: [
		starlight({
			title: 'TRANSLUX',
			sidebar: [
				{ label: 'LGBTQ+ Rights Townhall', slug: 'dashboard' },
				{
					label: 'Guides',
					items: [
						{ label: 'Installation', slug: 'guides/installation' },
						{ label: 'Core Interfaces', slug: 'guides/interfaces' },
						{ label: 'Usage & API', slug: 'guides/usage' },
						{ label: 'Townhall Deep-Dive', slug: 'guides/townhall' },
					],
				},
				{
					label: 'Reference',
					autogenerate: { directory: 'reference' },
				},
			],
			customCss: [
				'./src/styles/custom.css',
			],
			components: {
				Footer: './src/components/Footer.astro',
				SiteTitle: './src/components/SiteTitle.astro',
			},
		}),
		sitemap(),
		partytown({ config: { forward: ["dataLayer.push"] } }),
		compress(),
		format(),
		inline(),
		icon(),
	],
});
